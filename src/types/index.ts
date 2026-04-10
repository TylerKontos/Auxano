// Auxano — Core TypeScript Types
// Mirrors the Data Model from the Product Spec

export type Sex = 'male' | 'female' | 'other';

export interface Child {
  id: string;
  name: string;
  date_of_birth: string; // ISO date string
  sex: Sex;
  photo_url?: string;
  is_premature: boolean;
  due_date?: string;
  created_at: string;
  updated_at: string;
}

export type FeedingType = 'breast' | 'bottle' | 'solid';

export interface FeedingLog {
  id: string;
  child_id: string;
  type: FeedingType;
  start_time: string;
  end_time?: string;
  left_duration_seconds?: number;
  right_duration_seconds?: number;
  volume_oz?: number;
  notes?: string;
  created_at: string;
}

export interface SleepLog {
  id: string;
  child_id: string;
  start_time: string;
  end_time?: string;
  notes?: string;
  created_at: string;
}

export type DiaperType = 'wet' | 'dirty' | 'both';
export type DiaperColor = 'yellow' | 'green' | 'brown' | 'black' | 'red' | 'white' | 'other';

export interface DiaperLog {
  id: string;
  child_id: string;
  type: DiaperType;
  color?: DiaperColor;
  notes?: string;
  timestamp: string;
  created_at: string;
}

export interface GrowthMeasurement {
  id: string;
  child_id: string;
  date: string;
  weight_kg?: number;
  height_cm?: number;
  head_circumference_cm?: number;
  source: 'manual' | 'doctor_visit';
  created_at: string;
}

export type MilestoneCategory = 'social' | 'language' | 'cognitive' | 'motor';

export interface Milestone {
  id: string;
  child_id: string;
  category: MilestoneCategory;
  title: string;
  achieved_date: string;
  notes?: string;
  photo_url?: string;
  created_at: string;
}

export type StoryEntryType = 'auto' | 'milestone' | 'moment' | 'journal';

export interface StoryEntry {
  id: string;
  child_id: string;
  date: string;
  type: StoryEntryType;
  title: string;
  body?: string;
  photo_url?: string;
  linked_log_id?: string;
  created_at: string;
}

export interface DoctorVisit {
  id: string;
  child_id: string;
  date: string;
  provider_name: string;
  reason: string;
  notes?: string;
  attachment_urls: string[];
  created_at: string;
}

export interface Vaccination {
  id: string;
  child_id: string;
  vaccine_name: string;
  recommended_age_months: number;
  administered_date?: string;
  lot_number?: string;
  provider?: string;
  created_at: string;
}

export interface Medication {
  id: string;
  child_id: string;
  name: string;
  dose_amount: string;
  timestamp: string;
  reason?: string;
  created_at: string;
}

export interface Reminder {
  id: string;
  child_id: string;
  title: string;
  date: string;
  is_recurring: boolean;
  recurrence_rule?: string;
  is_completed: boolean;
  created_at: string;
}

export type FamilyAccessLevel = 'copilot' | 'viewer';

export interface FamilyMember {
  id: string;
  child_id: string;
  name: string;
  role: string;
  access_level: FamilyAccessLevel;
  share_token?: string;
  added_date: string;
}
