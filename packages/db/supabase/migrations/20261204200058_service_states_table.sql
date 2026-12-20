-- asset_service_status => Tenant-controlled states an asset can be in.
-- Amend assets.service_status (and events) from free text to uuid FK.

create table public.asset_service_status (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  service_name text not null,
  metadata jsonb,
  created_at timestamptz not null default now(),
  unique (tenant_id, service_name)
);

alter table public.asset_service_status enable row level security;

create policy "Operators, tenants and hubs can view asset service statuses"
on public.asset_service_status
for select
using (
  public.is_operator()
  or public.is_tenant(tenant_id)
  or exists (
    select 1
    from public.tenant_hubs th
    where th.tenant_id = asset_service_status.tenant_id
      and public.is_hub_user(th.id)
  )
);

create policy "Operators and tenants can insert asset service statuses"
on public.asset_service_status
for insert
with check (
  public.is_operator()
  or public.is_tenant(tenant_id)
);

create policy "Operators and tenants can update asset service statuses"
on public.asset_service_status
for update
using (
  public.is_operator()
  or public.is_tenant(tenant_id)
)
with check (
  public.is_operator()
  or public.is_tenant(tenant_id)
);

create policy "Operators and tenants can delete asset service statuses"
on public.asset_service_status
for delete
using (
  public.is_operator()
  or public.is_tenant(tenant_id)
);

grant select, insert, update, delete on public.asset_service_status to authenticated, service_role;

-- Seed statuses from existing asset text values (per tenant).
insert into public.asset_service_status (tenant_id, service_name)
select distinct th.tenant_id, a.service_status
from public.assets a
join public.tenant_hubs th on th.id = a.hub_id
on conflict (tenant_id, service_name) do nothing;

-- View depends on assets.service_status; drop before column rewrite.
drop view if exists public.tenant_asset_service_counts;

-- Convert assets.service_status text -> uuid via staging column.
-- (ALTER ... USING cannot use subqueries.)
-- Drop the UPDATE OF trigger first; recreate after rename.
drop trigger if exists assets_record_service_status_event on public.assets;

alter table public.assets
  add column service_status_id uuid;

update public.assets a
set service_status_id = s.id
from public.tenant_hubs th
join public.asset_service_status s
  on s.tenant_id = th.tenant_id
where th.id = a.hub_id
  and s.service_name = a.service_status;

alter table public.assets
  alter column service_status_id set not null;

alter table public.assets
  drop column service_status;

alter table public.assets
  rename column service_status_id to service_status;

alter table public.assets
  add constraint assets_service_status_fkey
  foreign key (service_status)
  references public.asset_service_status (id)
  on delete cascade;

-- Convert historical events the same way.
alter table public.asset_service_status_events
  add column service_status_id uuid;

update public.asset_service_status_events e
set service_status_id = s.id
from public.assets a
join public.tenant_hubs th on th.id = a.hub_id
join public.asset_service_status s
  on s.tenant_id = th.tenant_id
where a.id = e.asset_id
  and s.service_name = e.service_status;

alter table public.asset_service_status_events
  alter column service_status_id set not null;

alter table public.asset_service_status_events
  drop column service_status;

alter table public.asset_service_status_events
  rename column service_status_id to service_status;

alter table public.asset_service_status_events
  add constraint asset_service_status_events_service_status_fkey
  foreign key (service_status)
  references public.asset_service_status (id)
  on delete cascade;

-- Recreate trigger dropped with assets.service_status.
create trigger assets_record_service_status_event
after insert or update of service_status
on public.assets
for each row
execute function public.record_asset_service_status_event();

-- Month-end counts: resolve uuid status back to service_name.
create or replace function public.tenant_hub_monthly_in_service_counts(
  p_tenant_id uuid,
  p_months int default 6
)
returns table (
  hub_id uuid,
  month date,
  in_service_count integer
)
language sql
stable
security invoker
set search_path = public
as $$
  with months as (
    select (date_trunc('month', now()) - (n || ' months')::interval)::date as month_start
    from generate_series(greatest(p_months, 1) - 1, 0, -1) as n
  ),
  hubs as (
    select h.id as hub_id
    from public.tenant_hubs h
    where h.tenant_id = p_tenant_id
  ),
  month_ends as (
    select
      m.month_start,
      (m.month_start + interval '1 month' - interval '1 microsecond') as month_end
    from months m
  ),
  asset_status_at_month as (
    select
      a.hub_id,
      me.month_start,
      (
        select e.service_status
        from public.asset_service_status_events e
        where e.asset_id = a.id
          and e.changed_at <= me.month_end
        order by e.changed_at desc
        limit 1
      ) as status_at_month
    from public.assets a
    inner join hubs h on h.hub_id = a.hub_id
    cross join month_ends me
    where a.created_at <= me.month_end
  )
  select
    h.hub_id,
    m.month_start as month,
    coalesce(
      count(asm.hub_id) filter (
        where s.service_name = 'in service'
      ),
      0
    )::integer as in_service_count
  from hubs h
  cross join months m
  left join asset_status_at_month asm
    on asm.hub_id = h.hub_id
   and asm.month_start = m.month_start
  left join public.asset_service_status s
    on s.id = asm.status_at_month
  group by h.hub_id, m.month_start
  order by m.month_start, h.hub_id;
$$;

-- Keep view returning human-readable status names for existing consumers.
create or replace view public.tenant_asset_service_counts
with (security_invoker = true) as
select
  t.id as tenant_id,
  t.display_name,
  t.company_name,
  s.service_name as service_status,
  count(a.id)::integer as asset_count
from public.tenants t
left join public.tenant_hubs h on h.tenant_id = t.id
left join public.assets a on a.hub_id = h.id
left join public.asset_service_status s on s.id = a.service_status
group by t.id, t.display_name, t.company_name, s.service_name;

grant select on public.tenant_asset_service_counts to authenticated, service_role;
