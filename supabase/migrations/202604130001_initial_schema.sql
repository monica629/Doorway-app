-- Digital Doorways core schema for multi-organization dental cybersecurity operations
-- Requires pgcrypto extension for UUID generation.

create extension if not exists "pgcrypto";

-- Enums
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type app_role as enum ('owner', 'regional_manager', 'office_manager', 'it_security');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'risk_level') then
    create type risk_level as enum ('low', 'medium', 'high', 'critical');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'review_status') then
    create type review_status as enum ('on_track', 'needs_attention', 'overdue');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'vendor_status') then
    create type vendor_status as enum ('active', 'pending_review', 'suspended');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'baa_status') then
    create type baa_status as enum ('signed', 'pending', 'expired');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'document_type') then
    create type document_type as enum ('baa', 'nda', 'vendor_access', 'security_policy', 'ai_policy');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'incident_severity') then
    create type incident_severity as enum ('low', 'medium', 'high', 'critical');
  end if;
end$$;

-- Base organizations and profiles
create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  dba_name text not null,
  created_at timestamptz not null default now()
);

drop policy if exists "Service role can manage organizations" on organizations;
create policy "Service role can manage organizations"
  on organizations
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid not null references organizations(id) on delete cascade,
  full_name text not null,
  title text not null default 'Team Member',
  email text not null,
  role app_role not null default 'office_manager',
  created_at timestamptz not null default now()
);

create index if not exists idx_profiles_org on profiles(organization_id);

-- Dashboard and operational tables
create table if not exists health_domains (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  key text not null,
  label text not null,
  score int not null check (score between 0 and 100),
  description text not null,
  created_at timestamptz not null default now(),
  unique (organization_id, key)
);

create table if not exists alerts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  title text not null,
  due_date timestamptz not null,
  severity text not null check (severity in ('info', 'warning', 'critical')),
  module text not null,
  created_at timestamptz not null default now()
);

create table if not exists activity_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  actor text not null,
  action text not null,
  detail text not null,
  timestamp timestamptz not null default now()
);

create table if not exists digital_doorways (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  category text not null,
  name text not null,
  owner text not null,
  risk_level risk_level not null,
  status review_status not null,
  last_review_date date not null,
  next_review_date date not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists access_reviews (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  employee_name text not null,
  location text not null,
  role text not null,
  systems text[] not null default '{}',
  mfa_enabled boolean not null default false,
  shared_account_flag boolean not null default false,
  last_review_date date not null,
  created_at timestamptz not null default now()
);

create table if not exists workflows (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  employee_name text not null,
  type text not null check (type in ('onboarding', 'offboarding')),
  owner text not null,
  status text not null check (status in ('not_started', 'in_progress', 'complete')),
  due_date date not null,
  created_at timestamptz not null default now()
);

create table if not exists vendors (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  service_type text not null,
  contact_name text not null,
  contact_email text not null,
  status vendor_status not null,
  baa_status baa_status not null,
  baa_expires_at date not null,
  risk_level risk_level not null,
  systems_accessed text[] not null default '{}',
  last_review_date date not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_vendors_org_name on vendors(organization_id, name);

create table if not exists generated_documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  type document_type not null,
  title text not null,
  version text not null default 'v1.0',
  effective_date date not null,
  body text not null,
  created_by text not null,
  created_at timestamptz not null default now()
);

create table if not exists ai_approvals (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  tool_name text not null,
  requested_by text not null,
  use_case text not null,
  phi_exposure boolean not null default false,
  status text not null check (status in ('pending', 'approved', 'rejected')),
  risk_level risk_level not null,
  created_at timestamptz not null default now()
);

create table if not exists locations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  market text not null,
  manager text not null,
  opened_at date not null,
  compliance_score int not null check (compliance_score between 0 and 100),
  integration_phase text not null check (integration_phase in ('discovery', 'technical', 'training', 'stabilization')),
  created_at timestamptz not null default now()
);

create table if not exists staff_training (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  employee_name text not null,
  role text not null,
  location text not null,
  assigned_training text not null,
  due_date date not null,
  completed_at date,
  created_at timestamptz not null default now()
);

create table if not exists monthly_reviews (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  manager text not null,
  location text not null,
  month text not null,
  checks jsonb not null default '[]'::jsonb,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists incidents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  title text not null,
  severity incident_severity not null,
  discovered_at timestamptz not null,
  status text not null check (status in ('open', 'contained', 'closed')),
  summary text not null,
  created_at timestamptz not null default now()
);

create table if not exists incident_timeline (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  incident_id uuid not null references incidents(id) on delete cascade,
  timestamp timestamptz not null,
  actor text not null,
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists compliance_reports (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  period_label text not null,
  generated_at timestamptz not null default now(),
  generated_by text not null,
  score int not null check (score between 0 and 100),
  highlights text[] not null default '{}'
);

-- RLS helpers
create or replace function current_org_id()
returns uuid
language sql
stable
as $$
  select organization_id from profiles where id = auth.uid()
$$;

-- Enable row level security
alter table organizations enable row level security;
alter table profiles enable row level security;
alter table health_domains enable row level security;
alter table alerts enable row level security;
alter table activity_events enable row level security;
alter table digital_doorways enable row level security;
alter table access_reviews enable row level security;
alter table workflows enable row level security;
alter table vendors enable row level security;
alter table generated_documents enable row level security;
alter table ai_approvals enable row level security;
alter table locations enable row level security;
alter table staff_training enable row level security;
alter table monthly_reviews enable row level security;
alter table incidents enable row level security;
alter table incident_timeline enable row level security;
alter table compliance_reports enable row level security;

-- Policies
drop policy if exists "Users can read own organization record" on organizations;
create policy "Users can read own organization record"
  on organizations
  for select
  using (id = current_org_id());

drop policy if exists "Users can read own profile" on profiles;
create policy "Users can read own profile"
  on profiles
  for select
  using (id = auth.uid());

drop policy if exists "Users can update own profile" on profiles;
create policy "Users can update own profile"
  on profiles
  for update
  using (id = auth.uid());

drop policy if exists "Service role can manage profiles" on profiles;
create policy "Service role can manage profiles"
  on profiles
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

-- Shared policy generator for org scoped tables
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'health_domains',
    'alerts',
    'activity_events',
    'digital_doorways',
    'access_reviews',
    'workflows',
    'vendors',
    'generated_documents',
    'ai_approvals',
    'locations',
    'staff_training',
    'monthly_reviews',
    'incidents',
    'incident_timeline',
    'compliance_reports'
  ]
  loop
    execute format('drop policy if exists "Org members can read %I" on %I;', table_name, table_name);
    execute format('create policy "Org members can read %I" on %I for select using (organization_id = current_org_id());', table_name, table_name);

    execute format('drop policy if exists "Org owners and security can manage %I" on %I;', table_name, table_name);
    execute format(
      'create policy "Org owners and security can manage %I" on %I for all using (
        organization_id = current_org_id() and exists (
          select 1 from profiles p
          where p.id = auth.uid()
          and p.organization_id = current_org_id()
          and p.role in (''owner'', ''it_security'', ''regional_manager'')
        )
      ) with check (
        organization_id = current_org_id() and exists (
          select 1 from profiles p
          where p.id = auth.uid()
          and p.organization_id = current_org_id()
          and p.role in (''owner'', ''it_security'', ''regional_manager'')
        )
      );',
      table_name,
      table_name
    );
  end loop;
end$$;
