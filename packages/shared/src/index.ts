export type UserRole =
  | "student"
  | "teacher"
  | "parent"
  | "administrator";

export type EducationLevel =
  | "primary"
  | "secondary"
  | "tvet"
  | "university";

export type ContentProvenance =
  | "official"
  | "teacher"
  | "ai_supplementary";

export type ProcessingStatus =
  | "queued"
  | "processing"
  | "ready"
  | "failed";

export interface LearningResource {
  id: string;
  title: string;
  description?: string;
  educationLevel: EducationLevel;
  language: string;
  provenance: ContentProvenance;
  approvalStatus: "draft" | "pending" | "approved" | "rejected";
}

export interface StudyDocument {
  id: string;
  workspaceId: string;
  fileName: string;
  mimeType: string;
  processingStatus: ProcessingStatus;
  pageCount?: number;
}

export interface SourceReference {
  documentId: string;
  pageNumber?: number;
  sectionTitle?: string;
  excerpt?: string;
}
