begin;

create table public.referral_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  code text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint referral_codes_code_format
    check (code ~ '^[A-Z0-9]{8,16}$')
);

create table public.referrals (
  id uuid primary key default gen_random_uuid(),
  referral_code_id uuid not null references public.referral_codes(id),
  referrer_user_id uuid not null references auth.users(id) on delete cascade,
  referred_user_id uuid not null unique references auth.users(id) on delete cascade,
  status text not null default 'registered',
  reward_amount numeric(10,2),
  reward_currency text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint referrals_not_self check (referrer_user_id <> referred_user_id),
  constraint referrals_status_check
    check (status in ('registered','qualified','approved','paid','rejected'))
);

alter table public.referral_codes enable row level security;
alter table public.referrals enable row level security;

revoke all on public.referral_codes from public, anon;
revoke all on public.referrals from public, anon;

grant select on public.referral_codes to authenticated;
grant select on public.referrals to authenticated;

create policy referral_codes_own
on public.referral_codes
for all to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy referrals_referrer_read
on public.referrals
for select to authenticated
using (referrer_user_id = auth.uid() or referred_user_id = auth.uid());

create index referrals_referrer_idx
on public.referrals(referrer_user_id, created_at desc);

create index referrals_status_idx
on public.referrals(status, created_at desc);


create or replace function public.get_my_referral_code()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_code text;
begin
  if v_user is null then
    raise exception 'Authentication required';
  end if;

  select code into v_code
  from public.referral_codes
  where user_id = v_user;

  if v_code is not null then
    return v_code;
  end if;

  loop
    v_code := upper(substr(md5(gen_random_uuid()::text), 1, 10));

    begin
      insert into public.referral_codes(user_id, code)
      values (v_user, v_code);
      return v_code;
    exception when unique_violation then
    end;
  end loop;
end;
$$;

revoke all on function public.get_my_referral_code() from public, anon;
grant execute on function public.get_my_referral_code() to authenticated;


create or replace function public.claim_referral(p_code text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_referrer uuid;
  v_code_id uuid;
begin
  if v_user is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1 from auth.users
    where id = v_user
      and created_at >= now() - interval '24 hours'
  ) then
    return false;
  end if;

  select id, user_id
  into v_code_id, v_referrer
  from public.referral_codes
  where code = upper(trim(p_code))
    and active = true;

  if v_code_id is null or v_referrer = v_user then
    return false;
  end if;

  insert into public.referrals (
    referral_code_id,
    referrer_user_id,
    referred_user_id
  )
  values (
    v_code_id,
    v_referrer,
    v_user
  )
  on conflict (referred_user_id) do nothing;

  return found;
end;
$$;

revoke all on function public.claim_referral(text) from public, anon;
grant execute on function public.claim_referral(text) to authenticated;

commit;
