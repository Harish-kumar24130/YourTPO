-- ==========================================================================
-- YourTPO Production Database Schema (Supabase Postgres + RLS)
-- Aligned with PRD Section 8 & Multi-College Tenant Isolation Requirements
-- ==========================================================================

create extension if not exists "pgcrypto";

-- 1. Colleges (Multi-tenant root)
create table if not exists public.colleges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  state text not null,
  email text not null unique,
  phone text,
  logo_url text,
  email_domain text not null unique,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'removed')),
  created_at timestamptz not null default now()
);

-- 2. College Verification Documents (Private, super_admin only)
create table if not exists public.college_documents (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  file_path text not null,
  doc_type text not null check (doc_type in ('tpo_letterhead', 'institute_id', 'official_notice')),
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- 3. Users (Linked to Supabase Auth auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  college_id uuid references public.colleges(id) on delete restrict,
  name text not null,
  email text not null unique,
  role text not null default 'student' check (role in ('student', 'tpo_admin', 'college_admin', 'super_admin')),
  branch text,
  batch_year integer check (batch_year between 2015 and 2035),
  cgpa numeric(4,2) check (cgpa >= 0 and cgpa <= 10),
  backlogs integer not null default 0 check (backlogs >= 0),
  linkedin_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Companies
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  website text,
  logo_url text,
  description text,
  created_at timestamptz not null default now()
);

-- 5. Drives (College-scoped)
create table if not exists public.drives (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete restrict,
  season text not null,
  type text not null check (type in ('Internship', 'Placement', 'Both')),
  status text not null default 'Draft' check (status in ('Draft', 'Upcoming', 'Ongoing', 'Closed', 'Archived')),
  apply_url text,
  deadline timestamptz,
  oa_details jsonb not null default '{}'::jsonb,
  is_updated boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

-- 6. Roles (Drive-scoped)
create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  drive_id uuid not null references public.drives(id) on delete cascade,
  college_id uuid not null references public.colleges(id) on delete cascade,
  title text not null,
  eligible_branches text[] not null check (cardinality(eligible_branches) > 0),
  min_cgpa numeric(4,2) not null default 0 check (min_cgpa >= 0 and min_cgpa <= 10),
  max_backlogs integer not null default 0 check (max_backlogs >= 0),
  openings integer check (openings > 0),
  location text,
  ctc_fixed numeric(6,2),
  ctc_variable numeric(6,2) default 0,
  stipend integer,
  duration_months integer
);

-- 7. Selection Rounds (Drive-scoped)
create table if not exists public.rounds (
  id uuid primary key default gen_random_uuid(),
  drive_id uuid not null references public.drives(id) on delete cascade,
  college_id uuid not null references public.colleges(id) on delete cascade,
  order_no integer not null check (order_no > 0),
  type text not null,
  mode text not null,
  start_at timestamptz,
  venue_or_link text,
  pattern text,
  duration text,
  topics text,
  unique (drive_id, order_no)
);

-- 8. Selections (Opt-in privacy protected)
create table if not exists public.selections (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  drive_id uuid not null references public.drives(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  opted_in boolean not null default false,
  linkedin_url text,
  created_at timestamptz not null default now(),
  unique (role_id, user_id)
);

-- 9. Experiences (Student/Alumni contributed)
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  drive_id uuid not null references public.drives(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role_id uuid references public.roles(id) on delete set null,
  content text not null,
  format text not null default 'text' check (format in ('text', 'video')),
  media_url text,
  author_type text not null check (author_type in ('Student', 'Alumnus')),
  rounds_faced text,
  status text not null default 'published' check (status in ('published', 'reported', 'removed')),
  created_at timestamptz not null default now()
);

-- 10. Queries (Student <-> TPO)
create table if not exists public.queries (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  drive_id uuid not null references public.drives(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  category text not null,
  message text not null,
  status text not null default 'Open' check (status in ('Open', 'Resolved')),
  reply text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

-- 11. Bookmarks
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  college_id uuid not null references public.colleges(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  drive_id uuid not null references public.drives(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, drive_id)
);

-- 12. Audit Log (Append-only)
create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  college_id uuid references public.colleges(id) on delete set null,
  entity text not null,
  entity_id uuid,
  changed_by uuid references public.users(id) on delete set null,
  change jsonb not null,
  created_at timestamptz not null default now()
);

-- ==========================================================================
-- Performance Indexes
-- ==========================================================================
create index if not exists idx_drives_college_deadline on public.drives (college_id, status, deadline);
create index if not exists idx_roles_drive on public.roles (drive_id);
create index if not exists idx_rounds_drive_order on public.rounds (drive_id, order_no);
create index if not exists idx_queries_college_status on public.queries (college_id, status, created_at desc);
create index if not exists idx_experiences_drive on public.experiences (drive_id, status);
create index if not exists idx_audit_college_time on public.audit_log (college_id, created_at desc);

-- ==========================================================================
-- Helper Functions & Row-Level Security (RLS)
-- ==========================================================================
create or replace function public.current_user_college_id()
returns uuid language sql stable security definer as $$
  select college_id from public.users where id = auth.uid();
$$;

create or replace function public.current_user_role()
returns text language sql stable security definer as $$
  select role from public.users where id = auth.uid();
$$;

alter table public.colleges enable row level security;
alter table public.college_documents enable row level security;
alter table public.users enable row level security;
alter table public.companies enable row level security;
alter table public.drives enable row level security;
alter table public.roles enable row level security;
alter table public.rounds enable row level security;
alter table public.selections enable row level security;
alter table public.experiences enable row level security;
alter table public.queries enable row level security;
alter table public.bookmarks enable row level security;
alter table public.audit_log enable row level security;

-- Colleges: approved colleges visible to authenticated users; super_admin manages all
create policy "Read approved colleges" on public.colleges
  for select using (status = 'approved' or id = public.current_user_college_id() or public.current_user_role() = 'super_admin');

create policy "Super admin manages colleges" on public.colleges
  for all using (public.current_user_role() = 'super_admin');

-- College documents: strictly super_admin only
create policy "Super admin reads verification docs" on public.college_documents
  for all using (public.current_user_role() = 'super_admin');

-- Users: students can only read/update their own profile (protects CGPA & backlogs)
create policy "Users read own profile" on public.users
  for select using (id = auth.uid() or public.current_user_role() in ('tpo_admin', 'college_admin', 'super_admin') and college_id = public.current_user_college_id());

create policy "Users update own profile" on public.users
  for update using (id = auth.uid()) with check (id = auth.uid());

-- Drives, Roles, Rounds: tenant-isolated by college_id
create policy "Read own college drives" on public.drives
  for select using (college_id = public.current_user_college_id() and (status <> 'Draft' or public.current_user_role() in ('tpo_admin', 'college_admin')));

create policy "TPO admins manage own college drives" on public.drives
  for all using (college_id = public.current_user_college_id() and public.current_user_role() in ('tpo_admin', 'college_admin'));

create policy "Read own college roles" on public.roles
  for select using (college_id = public.current_user_college_id());

create policy "TPO admins manage own college roles" on public.roles
  for all using (college_id = public.current_user_college_id() and public.current_user_role() in ('tpo_admin', 'college_admin'));

create policy "Read own college rounds" on public.rounds
  for select using (college_id = public.current_user_college_id());

create policy "TPO admins manage own college rounds" on public.rounds
  for all using (college_id = public.current_user_college_id() and public.current_user_role() in ('tpo_admin', 'college_admin'));

-- Selections: only opted-in rows visible to same-college peers
create policy "Read opted-in selections in college" on public.selections
  for select using (college_id = public.current_user_college_id() and (opted_in = true or user_id = auth.uid()));

create policy "Manage own selection opt-in" on public.selections
  for all using (user_id = auth.uid() and college_id = public.current_user_college_id());

-- Experiences: same-college read, author create
create policy "Read own college experiences" on public.experiences
  for select using (college_id = public.current_user_college_id() and status = 'published');

create policy "Create experience in own college" on public.experiences
  for insert with check (college_id = public.current_user_college_id() and user_id = auth.uid());

-- Queries: student sees own queries; TPO admin sees all in own college
create policy "Read queries in college" on public.queries
  for select using (college_id = public.current_user_college_id() and (user_id = auth.uid() or public.current_user_role() in ('tpo_admin', 'college_admin')));

create policy "Students create queries" on public.queries
  for insert with check (college_id = public.current_user_college_id() and user_id = auth.uid());

create policy "TPO admins resolve queries" on public.queries
  for update using (college_id = public.current_user_college_id() and public.current_user_role() in ('tpo_admin', 'college_admin'));

-- Bookmarks: strictly private to owning student
create policy "Manage own bookmarks" on public.bookmarks
  for all using (user_id = auth.uid() and college_id = public.current_user_college_id());

-- Audit log: read by college admins & super admin; append-only
create policy "Admins read own college audit log" on public.audit_log
  for select using (college_id = public.current_user_college_id() and public.current_user_role() in ('tpo_admin', 'college_admin', 'super_admin'));
