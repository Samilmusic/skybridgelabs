-- Sky Bridge Labs client portal schema
-- Every table has Row Level Security enabled. Authorization is enforced in Postgres,
-- so a browser holding only the public anon key can never read another organisation's data.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Core tables
-- ---------------------------------------------------------------------------
create table public.organisations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 160),
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text check (char_length(full_name) <= 120),
  is_staff boolean not null default false,          -- Sky Bridge Labs administrators
  created_at timestamptz not null default now()
);

create table public.organisation_members (
  org_id uuid not null references public.organisations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'client_member' check (role in ('client_admin', 'client_member')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 200),
  description text check (char_length(description) <= 4000),
  status text not null default 'planning' check (status in ('planning', 'in_progress', 'in_review', 'on_hold', 'completed')),
  start_date date,
  target_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.service_requests (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations (id) on delete cascade,
  created_by uuid not null references public.profiles (id),
  title text not null check (char_length(title) between 5 and 200),
  description text not null check (char_length(description) between 10 and 5000),
  category text not null check (category in ('new_feature', 'access', 'change', 'consultation', 'other')),
  status text not null default 'submitted' check (status in ('submitted', 'under_review', 'approved', 'in_progress', 'completed', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations (id) on delete cascade,
  created_by uuid not null references public.profiles (id),
  subject text not null check (char_length(subject) between 5 and 200),
  description text not null check (char_length(description) between 10 and 5000),
  priority text not null default 'p3' check (priority in ('p1', 'p2', 'p3', 'p4')),
  status text not null default 'open' check (status in ('open', 'in_progress', 'waiting_on_client', 'resolved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets (id) on delete cascade,
  author_id uuid not null references public.profiles (id),
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  name text not null check (char_length(name) between 1 and 255),
  storage_path text not null unique,             -- '<org_id>/<uuid>-<filename>' in bucket client-documents
  size_bytes bigint not null check (size_bytes between 0 and 52428800),
  uploaded_by uuid not null references public.profiles (id),
  created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations (id) on delete cascade,
  number text not null unique,
  issued_on date not null,
  due_on date not null,
  amount_cents bigint not null check (amount_cents >= 0),
  currency char(3) not null default 'USD',
  status text not null default 'issued' check (status in ('draft', 'issued', 'paid', 'overdue', 'void')),
  pdf_path text,                                  -- path in bucket client-documents
  created_at timestamptz not null default now()
);

-- Website inquiries, written only by the /api/inquiry Pages Function using the service-role key.
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  full_name text not null, company text not null, email text not null, country char(2) not null,
  company_size text not null, services text[] not null, budget text not null, description text not null,
  contact_method text not null, phone text, consent boolean not null,
  ip_country text, user_agent text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed')),
  created_at timestamptz not null default now()
);

create index on public.organisation_members (user_id);
create index on public.projects (org_id);
create index on public.service_requests (org_id);
create index on public.tickets (org_id);
create index on public.ticket_messages (ticket_id);
create index on public.documents (org_id);
create index on public.invoices (org_id);

-- ---------------------------------------------------------------------------
-- Helper functions (security definer so policies can call them without recursion)
-- ---------------------------------------------------------------------------
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_staff from public.profiles where id = auth.uid()), false)
$$;

create or replace function public.is_member(target uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.organisation_members where org_id = target and user_id = auth.uid())
$$;

create or replace function public.is_org_admin(target uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.organisation_members where org_id = target and user_id = auth.uid() and role = 'client_admin')
$$;

revoke all on function public.is_staff() from public;
revoke all on function public.is_member(uuid) from public;
revoke all on function public.is_org_admin(uuid) from public;
grant execute on function public.is_staff() to authenticated;
grant execute on function public.is_member(uuid) to authenticated;
grant execute on function public.is_org_admin(uuid) to authenticated;

-- Create a profile automatically for every new auth user (accounts are created by invitation).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger t_projects before update on public.projects for each row execute function public.touch_updated_at();
create trigger t_requests before update on public.service_requests for each row execute function public.touch_updated_at();
create trigger t_tickets before update on public.tickets for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.organisations enable row level security;
alter table public.profiles enable row level security;
alter table public.organisation_members enable row level security;
alter table public.projects enable row level security;
alter table public.service_requests enable row level security;
alter table public.tickets enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.documents enable row level security;
alter table public.invoices enable row level security;
alter table public.inquiries enable row level security;

-- Organisations
create policy org_read on public.organisations for select to authenticated using (public.is_member(id) or public.is_staff());
create policy org_staff_write on public.organisations for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Profiles: users see themselves, people in their organisations, and staff see everyone.
create policy profile_read on public.profiles for select to authenticated using (
  id = auth.uid() or public.is_staff()
  or exists (select 1 from public.organisation_members a join public.organisation_members b on a.org_id = b.org_id where a.user_id = auth.uid() and b.user_id = profiles.id)
);
create policy profile_update_self on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- Only full_name may be changed by users; is_staff and email cannot be self-assigned.
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

-- Memberships
create policy members_read on public.organisation_members for select to authenticated using (public.is_member(org_id) or public.is_staff());
create policy members_staff_write on public.organisation_members for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Projects: clients read; staff manage.
create policy projects_read on public.projects for select to authenticated using (public.is_member(org_id) or public.is_staff());
create policy projects_staff_write on public.projects for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Service requests: members create in their own org as themselves with status 'submitted'; staff manage.
create policy requests_read on public.service_requests for select to authenticated using (public.is_member(org_id) or public.is_staff());
create policy requests_insert on public.service_requests for insert to authenticated with check (
  (public.is_member(org_id) and created_by = auth.uid() and status = 'submitted') or public.is_staff()
);
create policy requests_staff_update on public.service_requests for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy requests_staff_delete on public.service_requests for delete to authenticated using (public.is_staff());

-- Tickets
create policy tickets_read on public.tickets for select to authenticated using (public.is_member(org_id) or public.is_staff());
create policy tickets_insert on public.tickets for insert to authenticated with check (
  (public.is_member(org_id) and created_by = auth.uid() and status = 'open') or public.is_staff()
);
create policy tickets_staff_update on public.tickets for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy tickets_staff_delete on public.tickets for delete to authenticated using (public.is_staff());

-- Ticket messages: readable and writable by members of the ticket's organisation.
create policy messages_read on public.ticket_messages for select to authenticated using (
  exists (select 1 from public.tickets t where t.id = ticket_id and (public.is_member(t.org_id) or public.is_staff()))
);
create policy messages_insert on public.ticket_messages for insert to authenticated with check (
  author_id = auth.uid() and exists (select 1 from public.tickets t where t.id = ticket_id and (public.is_member(t.org_id) or public.is_staff()))
);

-- Documents
create policy documents_read on public.documents for select to authenticated using (public.is_member(org_id) or public.is_staff());
create policy documents_insert on public.documents for insert to authenticated with check (
  uploaded_by = auth.uid() and (public.is_member(org_id) or public.is_staff()) and storage_path like org_id::text || '/%'
);
create policy documents_delete on public.documents for delete to authenticated using (public.is_staff() or (uploaded_by = auth.uid() and public.is_member(org_id)));

-- Invoices: read-only for clients.
create policy invoices_read on public.invoices for select to authenticated using (public.is_member(org_id) or public.is_staff());
create policy invoices_staff_write on public.invoices for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Inquiries: staff read/update only. Inserts come from the service role, which bypasses RLS.
create policy inquiries_staff_read on public.inquiries for select to authenticated using (public.is_staff());
create policy inquiries_staff_update on public.inquiries for update to authenticated using (public.is_staff()) with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Storage: private bucket, objects namespaced by organisation id
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit) values ('client-documents', 'client-documents', false, 52428800)
on conflict (id) do nothing;

create policy "client docs read" on storage.objects for select to authenticated using (
  bucket_id = 'client-documents' and (public.is_staff() or public.is_member(((storage.foldername(name))[1])::uuid))
);
create policy "client docs upload" on storage.objects for insert to authenticated with check (
  bucket_id = 'client-documents' and (public.is_staff() or public.is_member(((storage.foldername(name))[1])::uuid))
);
create policy "client docs delete" on storage.objects for delete to authenticated using (
  bucket_id = 'client-documents' and (public.is_staff() or owner = auth.uid())
);
