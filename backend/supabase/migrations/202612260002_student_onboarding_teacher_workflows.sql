-- ETHIOLEARN onboarding, course selection, and teacher approval.
-- Apply to a DEVELOPMENT Supabase project only after reviewing the existing
-- identity/curriculum migration. This migration does not create users or grant
-- teacher/admin roles automatically.

create table if not exists public.student_academic_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  education_pathway text not null check (education_pathway in ('high_school_preparatory', 'university', 'masters')),
  field_of_study text not null,
  grade_level text check (grade_level in ('Grade 11', 'Grade 12')),
  academic_year text,
  semester text check (semester in ('Semester 1', 'Semester 2', 'Summer / Other')),
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint student_pathway_fields_check check (
    (education_pathway = 'high_school_preparatory'
      and grade_level is not null
      and academic_year is null
      and semester is null)
    or
    (education_pathway in ('university', 'masters')
      and grade_level is null
      and academic_year is not null
      and semester is not null)
  )
);

drop trigger if exists student_academic_profiles_set_updated_at on public.student_academic_profiles;
create trigger student_academic_profiles_set_updated_at
before update on public.student_academic_profiles
for each row execute procedure public.set_updated_at();

create table if not exists public.course_catalog (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete set null,
  education_pathway text not null check (education_pathway in ('high_school_preparatory', 'university', 'masters')),
  field_of_study text not null,
  grade_level text check (grade_level in ('Grade 11', 'Grade 12')),
  academic_year text,
  semester text,
  course_code text,
  title text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint course_catalog_pathway_fields_check check (
    (education_pathway = 'high_school_preparatory'
      and grade_level is not null
      and academic_year is null)
    or
    (education_pathway in ('university', 'masters')
      and grade_level is null
      and academic_year is not null)
  )
);
create index if not exists course_catalog_pathway_idx
  on public.course_catalog(education_pathway, field_of_study, is_active);

create table if not exists public.student_course_enrollments (
  id uuid primary key default gen_random_uuid(),
  student_user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.course_catalog(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  unique(student_user_id, course_id)
);
create index if not exists student_course_enrollments_student_idx
  on public.student_course_enrollments(student_user_id);

create table if not exists public.teacher_access_requests (
  user_id uuid primary key references auth.users(id) on delete cascade,
  institution_name text not null,
  department text,
  teaching_experience text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists teacher_access_requests_set_updated_at on public.teacher_access_requests;
create trigger teacher_access_requests_set_updated_at
before update on public.teacher_access_requests
for each row execute procedure public.set_updated_at();

create table if not exists public.teacher_course_assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.course_catalog(id) on delete cascade,
  assigned_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique(teacher_user_id, course_id)
);
create index if not exists teacher_course_assignments_teacher_idx
  on public.teacher_course_assignments(teacher_user_id);

alter table public.student_academic_profiles enable row level security;
alter table public.course_catalog enable row level security;
alter table public.student_course_enrollments enable row level security;
alter table public.teacher_access_requests enable row level security;
alter table public.teacher_course_assignments enable row level security;

create policy "student_academic_profile_read_own"
on public.student_academic_profiles for select to authenticated
using (user_id = (select auth.uid()));
create policy "student_academic_profile_insert_own"
on public.student_academic_profiles for insert to authenticated
with check (user_id = (select auth.uid()) and public.has_role('student'));
create policy "student_academic_profile_update_own"
on public.student_academic_profiles for update to authenticated
using (user_id = (select auth.uid()) and public.has_role('student'))
with check (user_id = (select auth.uid()) and public.has_role('student'));

create policy "course_catalog_read_active"
on public.course_catalog for select to authenticated
using (is_active = true);

create policy "student_enrollments_read_own"
on public.student_course_enrollments for select to authenticated
using (student_user_id = (select auth.uid()));
create policy "student_enrollments_insert_own"
on public.student_course_enrollments for insert to authenticated
with check (
  student_user_id = (select auth.uid())
  and public.has_role('student')
  and exists (
    select 1 from public.course_catalog c
    join public.student_academic_profiles p on p.user_id = (select auth.uid())
    where c.id = course_id
      and c.is_active = true
      and c.education_pathway = p.education_pathway
      and c.field_of_study = p.field_of_study
      and p.onboarding_completed = false
  )
);
create policy "student_enrollments_delete_own"
on public.student_course_enrollments for delete to authenticated
using (student_user_id = (select auth.uid()));

create policy "teacher_request_read_own_or_admin"
on public.teacher_access_requests for select to authenticated
using (user_id = (select auth.uid()) or public.has_role('administrator'));
create policy "teacher_request_insert_own"
on public.teacher_access_requests for insert to authenticated
with check (user_id = (select auth.uid()));
create policy "teacher_request_update_admin"
on public.teacher_access_requests for update to authenticated
using (public.has_role('administrator'))
with check (public.has_role('administrator'));

create policy "teacher_assignments_read_participants"
on public.teacher_course_assignments for select to authenticated
using (teacher_user_id = (select auth.uid()) or public.has_role('administrator'));
create policy "teacher_assignments_manage_admin"
on public.teacher_course_assignments for all to authenticated
using (public.has_role('administrator'))
with check (public.has_role('administrator'));

-- A teacher may submit resources only after an administrator has approved
-- the teacher account and assigned that teacher to the matching course.
alter table public.learning_resources
  add column if not exists course_id uuid references public.course_catalog(id) on delete set null;

create index if not exists learning_resources_course_idx
  on public.learning_resources(course_id);

create policy "approved_teachers_submit_resources"
on public.learning_resources for insert to authenticated
with check (
  created_by = (select auth.uid())
  and public.has_role('teacher')
  and provenance = 'teacher'
  and approval_status in ('draft', 'pending')
  and exists (
    select 1 from public.teacher_access_requests r
    where r.user_id = (select auth.uid()) and r.status = 'approved'
  )
  and exists (
    select 1 from public.teacher_course_assignments a
    where a.teacher_user_id = (select auth.uid())
      and a.course_id = learning_resources.course_id
  )
  and exists (
    select 1 from public.course_catalog c
    where c.id = learning_resources.course_id
      and c.subject_id = learning_resources.subject_id
  )
);
create policy "resource_owner_update_unpublished"
on public.learning_resources for update to authenticated
using (
  created_by = (select auth.uid())
  and approval_status in ('draft', 'pending')
)
with check (
  created_by = (select auth.uid())
  and approval_status in ('draft', 'pending')
);
create policy "administrator_manage_learning_resources"
on public.learning_resources for all to authenticated
using (public.has_role('administrator'))
with check (public.has_role('administrator'));

-- New teacher accounts can upload only to their own private namespace.
insert into storage.buckets (id, name, public, file_size_limit)
values ('private-teaching-files', 'private-teaching-files', false, 52428800)
on conflict (id) do nothing;

create policy "teacher_files_read_own"
on storage.objects for select to authenticated
using (bucket_id = 'private-teaching-files'
  and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "teacher_files_insert_own"
on storage.objects for insert to authenticated
with check (bucket_id = 'private-teaching-files'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and public.has_role('teacher')
  and exists (select 1 from public.teacher_access_requests r
    where r.user_id = (select auth.uid()) and r.status = 'approved'));
create policy "teacher_files_update_own"
on storage.objects for update to authenticated
using (bucket_id = 'private-teaching-files'
  and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'private-teaching-files'
  and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "teacher_files_delete_own"
on storage.objects for delete to authenticated
using (bucket_id = 'private-teaching-files'
  and (storage.foldername(name))[1] = (select auth.uid())::text);
