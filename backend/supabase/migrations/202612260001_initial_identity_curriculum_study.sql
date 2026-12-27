-- ETHIOLEARN initial identity, curriculum, and private study workspace schema.
-- Apply with the Supabase CLI to a DEVELOPMENT project first.
-- Do not run against production until reviewed and tested.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('student', 'teacher', 'parent', 'administrator')),
  assigned_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
create index if not exists user_roles_user_id_idx on public.user_roles(user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''))
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role)
  values (new.id, 'student')
  on conflict (user_id, role) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute procedure public.set_updated_at();

create or replace function public.has_role(required_role text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = required_role
  );
$$;

create table if not exists public.education_levels (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  education_level_id uuid references public.education_levels(id) on delete set null,
  code text,
  title text not null,
  language_code text not null default 'en',
  description text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists subjects_level_idx on public.subjects(education_level_id);

create table if not exists public.learning_resources (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete set null,
  title text not null,
  description text,
  resource_type text not null check (resource_type in ('textbook', 'teacher_note', 'worksheet', 'video', 'presentation', 'past_exam', 'other')),
  provenance text not null check (provenance in ('official', 'teacher', 'ai_supplementary')),
  approval_status text not null default 'draft' check (approval_status in ('draft', 'pending', 'approved', 'rejected')),
  language_code text not null default 'en',
  storage_path text,
  created_by uuid references auth.users(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists learning_resources_subject_idx on public.learning_resources(subject_id);
create index if not exists learning_resources_public_idx on public.learning_resources(approval_status, published_at);

create table if not exists public.guardian_links (
  id uuid primary key default gen_random_uuid(),
  guardian_user_id uuid not null references auth.users(id) on delete cascade,
  student_user_id uuid not null references auth.users(id) on delete cascade,
  relationship_label text,
  status text not null default 'pending' check (status in ('pending', 'verified', 'revoked')),
  created_at timestamptz not null default now(),
  unique (guardian_user_id, student_user_id),
  check (guardian_user_id <> student_user_id)
);

create table if not exists public.study_workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'My study space',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists study_workspaces_owner_idx on public.study_workspaces(owner_user_id);

create table if not exists public.study_documents (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.study_workspaces(id) on delete cascade,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  mime_type text not null,
  storage_path text not null unique,
  processing_status text not null default 'queued' check (processing_status in ('queued', 'processing', 'ready', 'failed')),
  page_count integer check (page_count is null or page_count >= 0),
  created_at timestamptz not null default now()
);
create index if not exists study_documents_workspace_idx on public.study_documents(workspace_id);

create table if not exists public.generated_resources (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.study_workspaces(id) on delete cascade,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  source_document_ids uuid[] not null default '{}',
  resource_type text not null check (resource_type in ('summary', 'notes', 'flashcards', 'question_set', 'mock_exam', 'explanation', 'study_plan')),
  title text not null,
  content jsonb not null,
  model_metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists generated_resources_workspace_idx on public.generated_resources(workspace_id);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.education_levels enable row level security;
alter table public.subjects enable row level security;
alter table public.learning_resources enable row level security;
alter table public.guardian_links enable row level security;
alter table public.study_workspaces enable row level security;
alter table public.study_documents enable row level security;
alter table public.generated_resources enable row level security;

create policy "profiles_select_own" on public.profiles for select to authenticated
using (id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles for update to authenticated
using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "user_roles_select_own" on public.user_roles for select to authenticated
using (user_id = (select auth.uid()));
create policy "education_levels_read_active" on public.education_levels for select to anon, authenticated
using (is_active = true);
create policy "subjects_read_published" on public.subjects for select to anon, authenticated
using (is_published = true);
create policy "learning_resources_read_approved" on public.learning_resources for select to anon, authenticated
using (approval_status = 'approved' and published_at is not null and published_at <= now());
create policy "guardian_links_read_participants" on public.guardian_links for select to authenticated
using (guardian_user_id = (select auth.uid()) or student_user_id = (select auth.uid()));

create policy "study_workspaces_select_own" on public.study_workspaces for select to authenticated
using (owner_user_id = (select auth.uid()));
create policy "study_workspaces_insert_own" on public.study_workspaces for insert to authenticated
with check (owner_user_id = (select auth.uid()));
create policy "study_workspaces_update_own" on public.study_workspaces for update to authenticated
using (owner_user_id = (select auth.uid())) with check (owner_user_id = (select auth.uid()));
create policy "study_workspaces_delete_own" on public.study_workspaces for delete to authenticated
using (owner_user_id = (select auth.uid()));

create policy "study_documents_select_own" on public.study_documents for select to authenticated
using (owner_user_id = (select auth.uid()));
create policy "study_documents_insert_own" on public.study_documents for insert to authenticated
with check (
  owner_user_id = (select auth.uid())
  and exists (select 1 from public.study_workspaces w where w.id = workspace_id and w.owner_user_id = (select auth.uid()))
);
create policy "study_documents_delete_own" on public.study_documents for delete to authenticated
using (owner_user_id = (select auth.uid()));

create policy "generated_resources_select_own" on public.generated_resources for select to authenticated
using (owner_user_id = (select auth.uid()));
create policy "generated_resources_insert_own" on public.generated_resources for insert to authenticated
with check (
  owner_user_id = (select auth.uid())
  and exists (select 1 from public.study_workspaces w where w.id = workspace_id and w.owner_user_id = (select auth.uid()))
);

insert into storage.buckets (id, name, public, file_size_limit)
values ('private-study-files', 'private-study-files', false, 20971520)
on conflict (id) do nothing;

create policy "study_files_select_own" on storage.objects for select to authenticated
using (bucket_id = 'private-study-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "study_files_insert_own" on storage.objects for insert to authenticated
with check (bucket_id = 'private-study-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "study_files_update_own" on storage.objects for update to authenticated
using (bucket_id = 'private-study-files' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'private-study-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "study_files_delete_own" on storage.objects for delete to authenticated
using (bucket_id = 'private-study-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
