create or replace function public.onboard_assets(
    primary_hub_id uuid,
    primary_rows jsonb
)

returns void --returns nothing
language plpgsql --proceedural language/postgres sql (Allows variables, if, loops etc)
as $$ --pnstring
begin
    insert into public.assets (reference_tag, asset_type, service_status, hub_id)
     select
    (r->>'reference_tag'),
    (r->>'asset_type')::uuid,
    (r->>'service_status')::uuid,
    primary_hub_id
  from jsonb_array_elements(primary_rows) as r;
end;
$$;

grant execute on function public.onboard_assets(uuid, jsonb) to authenticated;