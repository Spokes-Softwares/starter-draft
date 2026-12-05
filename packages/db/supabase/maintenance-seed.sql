-- Deterministic maintenance seed (local development only)
-- Depends on tenant-hub-seed.sql and assets-seed.sql.
-- Uses fixed hub_users.id and asset ids from those seeds.

insert into public.asset_maintenance_tier (id, maintenance_tier_name, tenant_id)
values
  ('66666666-6666-4666-8666-666666666611'::uuid, 'Safety check', '44444444-4444-4444-8444-444444444441'::uuid),
  ('66666666-6666-4666-8666-666666666612'::uuid, 'Brake service', '44444444-4444-4444-8444-444444444441'::uuid),
  ('66666666-6666-4666-8666-666666666613'::uuid, 'Full service', '44444444-4444-4444-8444-444444444441'::uuid),
  ('66666666-6666-4666-8666-666666666621'::uuid, 'Safety check', '44444444-4444-4444-8444-444444444442'::uuid),
  ('66666666-6666-4666-8666-666666666622'::uuid, 'Brake service', '44444444-4444-4444-8444-444444444442'::uuid),
  ('66666666-6666-4666-8666-666666666623'::uuid, 'Full service', '44444444-4444-4444-8444-444444444442'::uuid);

-- A handful of records across hubs (created_by = hub_users.id).
insert into public.maintenance_records (
  id,
  asset_id,
  parts,
  created_by,
  metadata,
  maintenance_tier,
  created_at
)
values
  (
    '99999999-9999-4999-8999-999999999901'::uuid,
    '88888888-8888-4888-8888-888888880101'::uuid,
    array['brake pads', 'brake cable'],
    '77777777-7777-4777-8777-777777777701'::uuid,
    '{"description":"Routine safety inspection completed."}'::jsonb,
    '66666666-6666-4666-8666-666666666611'::uuid,
    now() - interval '20 days'
  ),
  (
    '99999999-9999-4999-8999-999999999902'::uuid,
    '88888888-8888-4888-8888-888888880105'::uuid,
    array['chain', 'cassette'],
    '77777777-7777-4777-8777-777777777702'::uuid,
    '{"description":"Cleaned and lubricated the drivetrain."}'::jsonb,
    '66666666-6666-4666-8666-666666666613'::uuid,
    now() - interval '45 days'
  ),
  (
    '99999999-9999-4999-8999-999999999903'::uuid,
    '88888888-8888-4888-8888-888888880201'::uuid,
    array['brake pads'],
    '77777777-7777-4777-8777-777777777703'::uuid,
    '{"description":"Replaced worn brake pads and adjusted cable tension."}'::jsonb,
    '66666666-6666-4666-8666-666666666612'::uuid,
    now() - interval '12 days'
  ),
  (
    '99999999-9999-4999-8999-999999999904'::uuid,
    '88888888-8888-4888-8888-888888880401'::uuid,
    array['inner tube', 'tyre'],
    '77777777-7777-4777-8777-777777777707'::uuid,
    '{"description":"Replaced the inner tube after a puncture."}'::jsonb,
    '66666666-6666-4666-8666-666666666611'::uuid,
    now() - interval '8 days'
  ),
  (
    '99999999-9999-4999-8999-999999999905'::uuid,
    '88888888-8888-4888-8888-888888880401'::uuid,
    array['spokes', 'rim tape'],
    '77777777-7777-4777-8777-777777777708'::uuid,
    '{"description":"Trued the wheel and replaced a broken spoke."}'::jsonb,
    '66666666-6666-4666-8666-666666666613'::uuid,
    now() - interval '35 days'
  ),
  (
    '99999999-9999-4999-8999-999999999906'::uuid,
    '88888888-8888-4888-8888-888888880601'::uuid,
    array['gear cable', 'chain'],
    '77777777-7777-4777-8777-777777777711'::uuid,
    '{"description":"Full service: adjusted gears, brakes, and bearings."}'::jsonb,
    '66666666-6666-4666-8666-666666666613'::uuid,
    now() - interval '18 days'
  ),
  (
    '99999999-9999-4999-8999-999999999907'::uuid,
    '88888888-8888-4888-8888-888888880701'::uuid,
    array['brake pads', 'brake cable'],
    '77777777-7777-4777-8777-777777777713'::uuid,
    '{"description":"Routine safety inspection completed."}'::jsonb,
    '66666666-6666-4666-8666-666666666621'::uuid,
    now() - interval '14 days'
  ),
  (
    '99999999-9999-4999-8999-999999999908'::uuid,
    '88888888-8888-4888-8888-888888880805'::uuid,
    array['chain', 'cassette'],
    '77777777-7777-4777-8777-777777777716'::uuid,
    '{"description":"Cleaned and lubricated the drivetrain."}'::jsonb,
    '66666666-6666-4666-8666-666666666622'::uuid,
    now() - interval '22 days'
  );
