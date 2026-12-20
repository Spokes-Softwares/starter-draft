-- Track service status history for assets so month-end in-service
-- counts can be reconstructed per hub.

create table public.asset_service_status_events (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references public.assets (id) on delete cascade,
  service_status text not null,
  changed_at timestamptz not null default now()
);

create index asset_service_status_events_asset_changed_at_idx
  on public.asset_service_status_events (asset_id, changed_at desc);

alter table public.asset_service_status_events enable row level security;

create policy "Operators, Tenants and hubs can view asset_service_status_events"
on public.asset_service_status_events
for select
using (
  exists (
    select 1
    from public.assets a
    where a.id = asset_id
      and (
        public.is_hub_user(a.hub_id)
        or public.is_hub_tenant(a.hub_id)
        or public.is_operator()
      )
  )
);

create policy "Operators, Tenants and hubs can insert asset_service_status_events"
on public.asset_service_status_events
for insert
with check (
  exists (
    select 1
    from public.assets a
    where a.id = asset_id
      and (
        public.is_hub_user(a.hub_id)
        or public.is_hub_tenant(a.hub_id)
        or public.is_operator()
      )
  )
);

grant select, insert on public.asset_service_status_events to authenticated, service_role;

-- Record initial status on insert and subsequent status changes.
create or replace function public.record_asset_service_status_event()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.asset_service_status_events (asset_id, service_status, changed_at)
    values (new.id, new.service_status, new.created_at);
    return new;
  end if;

  if tg_op = 'UPDATE' and new.service_status is distinct from old.service_status then
    insert into public.asset_service_status_events (asset_id, service_status, changed_at)
    values (new.id, new.service_status, now());
  end if;

  return new;
end;
$$;

create trigger assets_record_service_status_event
after insert or update of service_status
on public.assets
for each row
execute function public.record_asset_service_status_event();

-- Backfill one event per existing asset at created_at.
insert into public.asset_service_status_events (asset_id, service_status, changed_at)
select a.id, a.service_status, a.created_at
from public.assets a
where not exists (
  select 1
  from public.asset_service_status_events e
  where e.asset_id = a.id
);

-- Month-end in-service counts per hub for the last N months (including current).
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
      count(asm.hub_id) filter (where asm.status_at_month = 'in service'),
      0
    )::integer as in_service_count
  from hubs h
  cross join months m
  left join asset_status_at_month asm
    on asm.hub_id = h.hub_id
   and asm.month_start = m.month_start
  group by h.hub_id, m.month_start
  order by m.month_start, h.hub_id;
$$;

grant execute on function public.tenant_hub_monthly_in_service_counts(uuid, int)
  to authenticated, service_role;
