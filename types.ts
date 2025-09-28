
export enum Role {
  Manager = 'manager',
  Assessor = 'assessor',
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
}

export interface Area {
  id: string;
  name: string;
}

export interface Criterion {
  id: string;
  text: string;
}

export interface ScoredCriterion extends Criterion {
  score: number; // 0: Not met, 1: Met
  notes: string;
  image?: string | null; // base64 string
}

export interface ChecklistSection {
  title: string;
  criteria: Criterion[];
}

export interface ScoredChecklistSection {
  title: string;
  criteria: ScoredCriterion[];
}

export type Checklist = Record<string, ChecklistSection>;
export type ScoredChecklist = Record<string, ScoredChecklistSection>;

export interface Audit {
  id: string;
  areaId: string;
  assessorId: string;
  date: string; // ISO 8601 format
  checklist: ScoredChecklist;
  totalScore: number;
  maxScore: number;
}
