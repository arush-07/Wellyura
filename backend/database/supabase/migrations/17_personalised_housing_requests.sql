begin;

-- =========================================================
-- PERSONALISED HOUSING REQUESTS
-- =========================================================

create table if not exists public.personalised_housing_requests (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  preferred_location text not null,
  university text,

  budget_amount numeric(12, 2),
  budget_currency text not null default 'GBP',
  budget_period text not null default 'month',

  move_in_date date,
  stay_length text,
  accommodation_type text,
  gender_preference text,

  requirements text not null,

  consent_to_contact boolean not null default false,

  status text not null default 'pending',

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint personalised_housing_budget_period_check
    check (budget_period in ('week', 'month')),

  constraint personalised_housing_status_check
    check (
      status in (
        'pending',
        'contacted',
        'options_found',
        'closed',
        'unable_to_fulfil',
        'cancelled'
      )
    )
);

create index if not exists
personalised_housing_requests_user_created_idx
on public.personalised_housing_requests (
  user_id,
  created_at desc
);

create index if not exists
personalised_housing_requests_status_created_idx
on public.personalised_housing_requests (
  status,
  created_at desc
);

alter table public.personalised_housing_requests
enable row level security;


-- =========================================================
-- SUBMIT PERSONALISED REQUEST
-- =========================================================

create or replace function
public.submit_personalised_housing_request(
  p_preferred_location text,
  p_university text default null,
  p_budget_amount numeric default null,
  p_budget_currency text default 'GBP',
  p_budget_period text default 'month',
  p_move_in_date date default null,
  p_stay_length text default null,
  p_accommodation_type text default null,
  p_gender_preference text default null,
  p_requirements text default null,
  p_consent_to_contact boolean default false
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();

  clean_location text :=
    nullif(btrim(coalesce(p_preferred_location, '')), '');

  clean_university text :=
    nullif(btrim(coalesce(p_university, '')), '');

  clean_requirements text :=
    nullif(btrim(coalesce(p_requirements, '')), '');

  clean_currency text :=
    upper(btrim(coalesce(p_budget_currency, 'GBP')));

  clean_period text :=
    lower(btrim(coalesce(p_budget_period, 'month')));

  existing_request_id uuid;
  new_request_id uuid;
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  if clean_location is null then
    raise exception 'Please enter your preferred location';
  end if;

  if char_length(clean_location) > 200 then
    raise exception 'Preferred location is too long';
  end if;

  if clean_requirements is null
     or char_length(clean_requirements) < 10
  then
    raise exception
      'Please describe your requirements in at least 10 characters';
  end if;

  if char_length(clean_requirements) > 3000 then
    raise exception
      'Requirements must be 3000 characters or fewer';
  end if;

  if p_budget_amount is not null
     and p_budget_amount <= 0
  then
    raise exception 'Budget must be greater than zero';
  end if;

  if clean_period not in ('week', 'month') then
    raise exception 'Invalid budget period';
  end if;

  if p_move_in_date is not null
     and p_move_in_date < current_date
  then
    raise exception 'Move-in date cannot be in the past';
  end if;

  if p_consent_to_contact is not true then
    raise exception
      'Consent is required so Wellyura can contact you about this request';
  end if;

  -- Prevent accidental duplicate submissions.
  select requests.id
  into existing_request_id
  from public.personalised_housing_requests requests
  where requests.user_id = current_user_id
    and lower(requests.preferred_location) =
        lower(clean_location)
    and requests.requirements = clean_requirements
    and requests.created_at >=
        now() - interval '5 minutes'
  order by requests.created_at desc
  limit 1;

  if existing_request_id is not null then
    return existing_request_id;
  end if;

  insert into public.personalised_housing_requests (
    user_id,
    preferred_location,
    university,
    budget_amount,
    budget_currency,
    budget_period,
    move_in_date,
    stay_length,
    accommodation_type,
    gender_preference,
    requirements,
    consent_to_contact,
    status
  )
  values (
    current_user_id,
    clean_location,
    clean_university,
    p_budget_amount,
    clean_currency,
    clean_period,
    p_move_in_date,
    nullif(btrim(coalesce(p_stay_length, '')), ''),
    nullif(btrim(coalesce(p_accommodation_type, '')), ''),
    nullif(btrim(coalesce(p_gender_preference, '')), ''),
    clean_requirements,
    true,
    'pending'
  )
  returning id into new_request_id;

  return new_request_id;
end;
$$;


-- =========================================================
-- SIGNED-IN USER REQUEST HISTORY
-- =========================================================

create or replace function
public.get_my_personalised_housing_requests()
returns table (
  request_id uuid,
  preferred_location text,
  university text,
  budget_amount numeric,
  budget_currency text,
  budget_period text,
  move_in_date date,
  stay_length text,
  accommodation_type text,
  gender_preference text,
  requirements text,
  status text,
  created_at timestamptz,
  updated_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  return query
  select
    requests.id,
    requests.preferred_location,
    requests.university,
    requests.budget_amount,
    requests.budget_currency,
    requests.budget_period,
    requests.move_in_date,
    requests.stay_length,
    requests.accommodation_type,
    requests.gender_preference,
    requests.requirements,
    requests.status,
    requests.created_at,
    requests.updated_at
  from public.personalised_housing_requests requests
  where requests.user_id = auth.uid()
  order by requests.created_at desc;
end;
$$;


-- =========================================================
-- ADMIN REQUEST LIST
-- =========================================================

create or replace function
public.admin_list_personalised_housing_requests()
returns table (
  request_id uuid,
  user_id uuid,
  user_email text,
  student_name text,
  preferred_location text,
  university text,
  budget_amount numeric,
  budget_currency text,
  budget_period text,
  move_in_date date,
  stay_length text,
  accommodation_type text,
  gender_preference text,
  requirements text,
  consent_to_contact boolean,
  status text,
  created_at timestamptz,
  updated_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1
    from public.user_roles roles
    where roles.user_id = auth.uid()
      and roles.role = 'admin'
  ) then
    raise exception 'Admin access required';
  end if;

  return query
  select
    requests.id,
    requests.user_id,
    users.email::text,

    coalesce(
      nullif(profiles.full_name, ''),
      split_part(users.email::text, '@', 1),
      'Wellyura student'
    ),

    requests.preferred_location,
    requests.university,
    requests.budget_amount,
    requests.budget_currency,
    requests.budget_period,
    requests.move_in_date,
    requests.stay_length,
    requests.accommodation_type,
    requests.gender_preference,
    requests.requirements,
    requests.consent_to_contact,
    requests.status,
    requests.created_at,
    requests.updated_at

  from public.personalised_housing_requests requests

  join auth.users users
    on users.id = requests.user_id

  left join public.profiles profiles
    on profiles.id = requests.user_id

  order by requests.created_at desc;
end;
$$;


-- =========================================================
-- ADMIN STATUS UPDATE
-- =========================================================

create or replace function
public.admin_set_personalised_housing_request_status(
  p_request_id uuid,
  p_status text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  clean_status text :=
    lower(btrim(coalesce(p_status, '')));

  updated_count integer;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1
    from public.user_roles roles
    where roles.user_id = auth.uid()
      and roles.role = 'admin'
  ) then
    raise exception 'Admin access required';
  end if;

  if clean_status not in (
    'pending',
    'contacted',
    'options_found',
    'closed',
    'unable_to_fulfil',
    'cancelled'
  ) then
    raise exception 'Invalid request status';
  end if;

  update public.personalised_housing_requests
  set
    status = clean_status,
    updated_at = now()
  where id = p_request_id;

  get diagnostics updated_count = row_count;

  return updated_count > 0;
end;
$$;


-- =========================================================
-- PERMISSIONS
-- =========================================================

revoke all
on table public.personalised_housing_requests
from public, anon, authenticated;

revoke all
on function public.submit_personalised_housing_request(
  text,
  text,
  numeric,
  text,
  text,
  date,
  text,
  text,
  text,
  text,
  boolean
)
from public, anon;

revoke all
on function public.get_my_personalised_housing_requests()
from public, anon;

revoke all
on function public.admin_list_personalised_housing_requests()
from public, anon;

revoke all
on function public.admin_set_personalised_housing_request_status(
  uuid,
  text
)
from public, anon;

grant execute
on function public.submit_personalised_housing_request(
  text,
  text,
  numeric,
  text,
  text,
  date,
  text,
  text,
  text,
  text,
  boolean
)
to authenticated, service_role;

grant execute
on function public.get_my_personalised_housing_requests()
to authenticated, service_role;

grant execute
on function public.admin_list_personalised_housing_requests()
to authenticated, service_role;

grant execute
on function public.admin_set_personalised_housing_request_status(
  uuid,
  text
)
to authenticated, service_role;


-- =========================================================
-- VERIFICATION
-- =========================================================

select
  to_regclass(
    'public.personalised_housing_requests'
  ) as personalised_housing_requests_table,

  to_regprocedure(
    'public.submit_personalised_housing_request(text,text,numeric,text,text,date,text,text,text,text,boolean)'
  ) as submit_function,

  to_regprocedure(
    'public.get_my_personalised_housing_requests()'
  ) as user_requests_function,

  to_regprocedure(
    'public.admin_list_personalised_housing_requests()'
  ) as admin_list_function,

  to_regprocedure(
    'public.admin_set_personalised_housing_request_status(uuid,text)'
  ) as admin_status_function;

commit;
