-- ============================================================
-- AUXANO — Initial Database Schema
-- Run this in Supabase: SQL Editor → New Query → Run
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- PROFILES
-- One row per user, linked to Supabase Auth
-- ────────────────────────────────────────────────────────────
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  avatar_url  text,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);

-- Auto-create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ────────────────────────────────────────────────────────────
-- CHILDREN
-- ────────────────────────────────────────────────────────────
create table public.children (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  date_of_birth   date not null,
  sex             text check (sex in ('male', 'female', 'other')) not null,
  photo_url       text,
  is_premature    boolean default false not null,
  due_date        date,
  created_by      uuid references auth.users(id) on delete cascade not null,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- FAMILY MEMBERS
-- Links users to children (co-parents and viewers)
-- ────────────────────────────────────────────────────────────
create table public.family_members (
  id            uuid primary key default gen_random_uuid(),
  child_id      uuid references public.children(id) on delete cascade not null,
  user_id       uuid references auth.users(id) on delete cascade not null,
  name          text not null,
  role          text,
  access_level  text check (access_level in ('copilot', 'viewer')) default 'copilot' not null,
  share_token   text unique,
  added_date    timestamptz default now() not null,
  unique(child_id, user_id)
);

-- Auto-add creator as copilot family member
create or replace function public.handle_new_child()
returns trigger as $$
declare
  creator_name text;
begin
  select full_name into creator_name
  from public.profiles where id = new.created_by;

  insert into public.family_members (child_id, user_id, name, role, access_level)
  values (new.id, new.created_by, coalesce(creator_name, 'Parent'), 'Parent', 'copilot');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_child_created
  after insert on public.children
  for each row execute function public.handle_new_child();

-- ────────────────────────────────────────────────────────────
-- FEEDING LOGS
-- ────────────────────────────────────────────────────────────
create table public.feeding_logs (
  id                      uuid primary key default gen_random_uuid(),
  child_id                uuid references public.children(id) on delete cascade not null,
  logged_by               uuid references auth.users(id) not null,
  type                    text check (type in ('breast', 'bottle', 'solid')) not null,
  start_time              timestamptz not null,
  end_time                timestamptz,
  left_duration_seconds   integer,
  right_duration_seconds  integer,
  volume_oz               numeric(5,2),
  notes                   text,
  created_at              timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- SLEEP LOGS
-- ────────────────────────────────────────────────────────────
create table public.sleep_logs (
  id          uuid primary key default gen_random_uuid(),
  child_id    uuid references public.children(id) on delete cascade not null,
  logged_by   uuid references auth.users(id) not null,
  start_time  timestamptz not null,
  end_time    timestamptz,
  notes       text,
  created_at  timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- DIAPER LOGS
-- ────────────────────────────────────────────────────────────
create table public.diaper_logs (
  id          uuid primary key default gen_random_uuid(),
  child_id    uuid references public.children(id) on delete cascade not null,
  logged_by   uuid references auth.users(id) not null,
  type        text check (type in ('wet', 'dirty', 'both')) not null,
  color       text check (color in ('yellow', 'green', 'brown', 'black', 'red', 'white', 'other')),
  notes       text,
  timestamp   timestamptz default now() not null,
  created_at  timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- GROWTH MEASUREMENTS
-- ────────────────────────────────────────────────────────────
create table public.growth_measurements (
  id                      uuid primary key default gen_random_uuid(),
  child_id                uuid references public.children(id) on delete cascade not null,
  logged_by               uuid references auth.users(id) not null,
  date                    date not null,
  weight_kg               numeric(5,3),
  height_cm               numeric(5,1),
  head_circumference_cm   numeric(5,1),
  source                  text check (source in ('manual', 'doctor_visit')) default 'manual' not null,
  created_at              timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- MILESTONES
-- ────────────────────────────────────────────────────────────
create table public.milestones (
  id            uuid primary key default gen_random_uuid(),
  child_id      uuid references public.children(id) on delete cascade not null,
  logged_by     uuid references auth.users(id) not null,
  category      text check (category in ('social', 'language', 'cognitive', 'motor')) not null,
  title         text not null,
  achieved_date date not null,
  notes         text,
  photo_url     text,
  created_at    timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- STORY ENTRIES
-- ────────────────────────────────────────────────────────────
create table public.story_entries (
  id              uuid primary key default gen_random_uuid(),
  child_id        uuid references public.children(id) on delete cascade not null,
  logged_by       uuid references auth.users(id) not null,
  date            date not null,
  type            text check (type in ('auto', 'milestone', 'moment', 'journal')) not null,
  title           text not null,
  body            text,
  photo_url       text,
  linked_log_id   uuid,
  created_at      timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- DOCTOR VISITS
-- ────────────────────────────────────────────────────────────
create table public.doctor_visits (
  id              uuid primary key default gen_random_uuid(),
  child_id        uuid references public.children(id) on delete cascade not null,
  logged_by       uuid references auth.users(id) not null,
  date            date not null,
  provider_name   text not null,
  reason          text not null,
  notes           text,
  attachment_urls text[] default '{}',
  created_at      timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- VACCINATIONS
-- ────────────────────────────────────────────────────────────
create table public.vaccinations (
  id                      uuid primary key default gen_random_uuid(),
  child_id                uuid references public.children(id) on delete cascade not null,
  vaccine_name            text not null,
  recommended_age_months  integer not null,
  administered_date       date,
  lot_number              text,
  provider                text,
  created_at              timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- MEDICATIONS
-- ────────────────────────────────────────────────────────────
create table public.medications (
  id            uuid primary key default gen_random_uuid(),
  child_id      uuid references public.children(id) on delete cascade not null,
  logged_by     uuid references auth.users(id) not null,
  name          text not null,
  dose_amount   text not null,
  timestamp     timestamptz default now() not null,
  reason        text,
  created_at    timestamptz default now() not null
);

-- ────────────────────────────────────────────────────────────
-- REMINDERS
-- ────────────────────────────────────────────────────────────
create table public.reminders (
  id                uuid primary key default gen_random_uuid(),
  child_id          uuid references public.children(id) on delete cascade not null,
  created_by        uuid references auth.users(id) not null,
  title             text not null,
  date              timestamptz not null,
  is_recurring      boolean default false not null,
  recurrence_rule   text,
  is_completed      boolean default false not null,
  created_at        timestamptz default now() not null
);

-- ============================================================
-- ROW LEVEL SECURITY
-- Users can only see data for children they are a family member of
-- ============================================================

alter table public.profiles           enable row level security;
alter table public.children           enable row level security;
alter table public.family_members     enable row level security;
alter table public.feeding_logs       enable row level security;
alter table public.sleep_logs         enable row level security;
alter table public.diaper_logs        enable row level security;
alter table public.growth_measurements enable row level security;
alter table public.milestones         enable row level security;
alter table public.story_entries      enable row level security;
alter table public.doctor_visits      enable row level security;
alter table public.vaccinations       enable row level security;
alter table public.medications        enable row level security;
alter table public.reminders          enable row level security;

-- Helper function: is the current user a family member of this child?
create or replace function public.is_family_member(p_child_id uuid)
returns boolean as $$
  select exists (
    select 1 from public.family_members
    where child_id = p_child_id
    and user_id = auth.uid()
  );
$$ language sql security definer;

-- PROFILES: users can only see and edit their own profile
create policy "profiles: own row" on public.profiles
  for all using (id = auth.uid());

-- CHILDREN: visible to family members only
create policy "children: family members" on public.children
  for all using (public.is_family_member(id));

-- FAMILY MEMBERS: visible to family members of same child
create policy "family_members: same child" on public.family_members
  for all using (public.is_family_member(child_id));

-- All log tables: same pattern — family members only
create policy "feeding_logs: family" on public.feeding_logs
  for all using (public.is_family_member(child_id));

create policy "sleep_logs: family" on public.sleep_logs
  for all using (public.is_family_member(child_id));

create policy "diaper_logs: family" on public.diaper_logs
  for all using (public.is_family_member(child_id));

create policy "growth_measurements: family" on public.growth_measurements
  for all using (public.is_family_member(child_id));

create policy "milestones: family" on public.milestones
  for all using (public.is_family_member(child_id));

create policy "story_entries: family" on public.story_entries
  for all using (public.is_family_member(child_id));

create policy "doctor_visits: family" on public.doctor_visits
  for all using (public.is_family_member(child_id));

create policy "vaccinations: family" on public.vaccinations
  for all using (public.is_family_member(child_id));

create policy "medications: family" on public.medications
  for all using (public.is_family_member(child_id));

create policy "reminders: family" on public.reminders
  for all using (public.is_family_member(child_id));

-- ============================================================
-- INDEXES — for fast queries on the most common lookups
-- ============================================================

create index on public.feeding_logs     (child_id, start_time desc);
create index on public.sleep_logs       (child_id, start_time desc);
create index on public.diaper_logs      (child_id, timestamp desc);
create index on public.growth_measurements (child_id, date desc);
create index on public.story_entries    (child_id, date desc);
create index on public.family_members   (user_id);
create index on public.family_members   (child_id);
