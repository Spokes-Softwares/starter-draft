-- Extend tenant_asset_status_trend to return per-hub counts so the
-- asset overview chart can draw one line per hub when a status is selected.
-- Return type change requires drop + recreate.

drop function if exists public.tenant_asset_status_trend(uuid, text, int, uuid, uuid);

create or replace function public.tenant_asset_status_trend(
  p_tenant_id uuid,
  p_bucket text,
  p_points int,
  p_hub_id uuid default null,
  p_asset_type uuid default null
)
returns table (
  bucket date,
  hub_id uuid,
  hub_name text,
  status_id uuid,
  service_name text,
  asset_count integer
)
language sql
stable
security invoker
set search_path = public
as $$
  with params as (
    select
      case
        when p_bucket in ('day', 'month') then p_bucket
        else null
      end as bucket_unit,
      greatest(coalesce(p_points, 1), 1) as point_count
  ),
  buckets as (
    select
      case
        when p.bucket_unit = 'day' then
          (date_trunc('day', now()) - (n || ' days')::interval)::date
        else
          (date_trunc('month', now()) - (n || ' months')::interval)::date
      end as bucket_start
    from params p
    cross join lateral generate_series(p.point_count - 1, 0, -1) as n
    where p.bucket_unit is not null
  ),
  bucket_ends as (
    select
      b.bucket_start,
      case
        when p.bucket_unit = 'day' then
          (b.bucket_start + interval '1 day' - interval '1 microsecond')
        else
          (b.bucket_start + interval '1 month' - interval '1 microsecond')
      end as bucket_end
    from buckets b
    cross join params p
  ),
  tenant_hubs as (
    select h.id as hub_id, h.display_name as hub_name
    from public.tenant_hubs h
    where h.tenant_id = p_tenant_id
      and (p_hub_id is null or h.id = p_hub_id)
  ),
  tenant_statuses as (
    select s.id as status_id, s.service_name
    from public.asset_service_status s
    where s.tenant_id = p_tenant_id
  ),
  tenant_assets as (
    select a.id as asset_id, a.hub_id, a.created_at
    from public.assets a
    inner join tenant_hubs th on th.hub_id = a.hub_id
    where (p_asset_type is null or a.asset_type = p_asset_type)
  ),
  asset_status_at_bucket as (
    select
      be.bucket_start,
      ta.hub_id,
      (
        select e.service_status
        from public.asset_service_status_events e
        where e.asset_id = ta.asset_id
          and e.changed_at <= be.bucket_end
        order by e.changed_at desc
        limit 1
      ) as status_at_bucket
    from tenant_assets ta
    cross join bucket_ends be
    where ta.created_at <= be.bucket_end
  ),
  counted as (
    select
      asb.bucket_start,
      asb.hub_id,
      asb.status_at_bucket as status_id,
      count(*)::integer as asset_count
    from asset_status_at_bucket asb
    where asb.status_at_bucket is not null
    group by asb.bucket_start, asb.hub_id, asb.status_at_bucket
  )
  select
    b.bucket_start as bucket,
    th.hub_id,
    th.hub_name,
    ts.status_id,
    ts.service_name,
    coalesce(c.asset_count, 0)::integer as asset_count
  from buckets b
  cross join tenant_hubs th
  cross join tenant_statuses ts
  left join counted c
    on c.bucket_start = b.bucket_start
   and c.hub_id = th.hub_id
   and c.status_id = ts.status_id
  order by b.bucket_start, th.hub_name, ts.service_name;
$$;

grant execute on function public.tenant_asset_status_trend(uuid, text, int, uuid, uuid)
  to authenticated, service_role;
