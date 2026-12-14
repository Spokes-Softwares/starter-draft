-- Deterministic maintenance seed (local development only)
-- Depends on tenant-hub-seed.sql and assets-seed.sql.
-- Uses fixed hub_users.id and asset ids from those seeds.
insert into public.asset_maintenance_plan (id, maintenance_plan_name, tenant_id, metadata)
values (
    '66666666-6666-4666-8666-666666666611'::uuid,
    'Safety check',
    '44444444-4444-4444-8444-444444444441'::uuid,
    '{"description":"A basic check of the bike ensuring it is safe to ride","parts":"None required unless worn components are identified (e.g. brake pads, inner tube)","additionalInformation":"Includes tyre pressure check, brake function test, bolt torque check, and drivetrain inspection. Estimated time: 15-20 minutes."}'::jsonb
  ),
  (
    '66666666-6666-4666-8666-666666666612'::uuid,
    'Brake service',
    '44444444-4444-4444-8444-444444444441'::uuid,
    '{"description":"Change brake cables, change brake pads or tighten brake up","parts":"Brake pads, inner brake cables, cable housing, ferrules, cable end crimps","additionalInformation":"Includes lever tension adjustment, caliper alignment, and rotor or rim wear inspection. Estimated time: 30-45 minutes."}'::jsonb
  ),
  (
    '66666666-6666-4666-8666-666666666613'::uuid,
    'Full service',
    '44444444-4444-4444-8444-444444444441'::uuid,
    '{"description":"Full strip service","parts":"Chain, cassette, brake pads, gear and brake cables, bar tape or grips, bearings and grease as needed","additionalInformation":"Complete bike strip-down, ultrasonic drivetrain clean, wheel truing, headset and bottom bracket service, and full safety test ride. Estimated time: 2-3 hours."}'::jsonb
  ),
  (
    '66666666-6666-4666-8666-666666666621'::uuid,
    'Bronze plan',
    '44444444-4444-4444-8444-444444444442'::uuid,
    '{"description":"Essential safety inspection and basic tune-up","parts":"Chain lube, inner tube if punctured","additionalInformation":"Covers tyre inflation, brake and gear check, chain lubrication, and frame bolt inspection. Estimated time: 20 minutes."}'::jsonb
  ),
  (
    '66666666-6666-4666-8666-666666666622'::uuid,
    'Silver plan',
    '44444444-4444-4444-8444-444444444442'::uuid,
    '{"description":"Standard tune-up including gear indexing and brake adjustments","parts":"Brake pads, inner gear and brake cables","additionalInformation":"Includes everything in Bronze plus wheel true check, drivetrain degrease, and cable tensioning. Estimated time: 45-60 minutes."}'::jsonb
  ),
  (
    '66666666-6666-4666-8666-666666666623'::uuid,
    'Gold plan',
    '44444444-4444-4444-8444-444444444442'::uuid,
    '{"description":"Comprehensive service with drivetrain overhaul and bearing checks","parts":"Chain, cassette, brake pads, full cable set, rim tape","additionalInformation":"Includes everything in Silver plus full drivetrain clean, wheel truing, bottom bracket and headset adjustment. Estimated time: 90-120 minutes."}'::jsonb
  ),
  (
    '66666666-6666-4666-8666-666666666624'::uuid,
    'Platinum plan',
    '44444444-4444-4444-8444-444444444442'::uuid,
    '{"description":"Complete strip-down rebuild and precision restoration","parts":"Full cable and housing kit, chain, cassette, brake pads, headset and hub bearings, bar tape or grips","additionalInformation":"Full frame strip, ultrasonic component clean, bearing repacking or replacement, suspension/hydraulic bleed if applicable, and extended test ride. Estimated time: 3+ hours."}'::jsonb
  );
-- A handful of records across hubs (created_by = hub_users.id).
insert into public.maintenance_records (
    id,
    asset_id,
    parts,
    created_by,
    metadata,
    maintenance_plan,
    created_at
  )
values (
    '99999999-9999-4999-8999-999999999901'::uuid,
    '88888888-8888-4888-8888-888888880101'::uuid,
    array ['brake pads', 'brake cable'],
    '77777777-7777-4777-8777-777777777701'::uuid,
    '{"description":"Routine safety inspection completed."}'::jsonb,
    '66666666-6666-4666-8666-666666666611'::uuid,
    now() - interval '20 days'
  ),
  (
    '99999999-9999-4999-8999-999999999902'::uuid,
    '88888888-8888-4888-8888-888888880105'::uuid,
    array ['chain', 'cassette'],
    '77777777-7777-4777-8777-777777777702'::uuid,
    '{"description":"Cleaned and lubricated the drivetrain."}'::jsonb,
    '66666666-6666-4666-8666-666666666613'::uuid,
    now() - interval '45 days'
  ),
  (
    '99999999-9999-4999-8999-999999999903'::uuid,
    '88888888-8888-4888-8888-888888880201'::uuid,
    array ['brake pads'],
    '77777777-7777-4777-8777-777777777703'::uuid,
    '{"description":"Replaced worn brake pads and adjusted cable tension."}'::jsonb,
    '66666666-6666-4666-8666-666666666612'::uuid,
    now() - interval '12 days'
  ),
  (
    '99999999-9999-4999-8999-999999999904'::uuid,
    '88888888-8888-4888-8888-888888880401'::uuid,
    array ['inner tube', 'tyre'],
    '77777777-7777-4777-8777-777777777707'::uuid,
    '{"description":"Replaced the inner tube after a puncture."}'::jsonb,
    '66666666-6666-4666-8666-666666666611'::uuid,
    now() - interval '8 days'
  ),
  (
    '99999999-9999-4999-8999-999999999905'::uuid,
    '88888888-8888-4888-8888-888888880401'::uuid,
    array ['spokes', 'rim tape'],
    '77777777-7777-4777-8777-777777777708'::uuid,
    '{"description":"Trued the wheel and replaced a broken spoke."}'::jsonb,
    '66666666-6666-4666-8666-666666666613'::uuid,
    now() - interval '35 days'
  ),
  (
    '99999999-9999-4999-8999-999999999906'::uuid,
    '88888888-8888-4888-8888-888888880601'::uuid,
    array ['gear cable', 'chain'],
    '77777777-7777-4777-8777-777777777711'::uuid,
    '{"description":"Full service: adjusted gears, brakes, and bearings."}'::jsonb,
    '66666666-6666-4666-8666-666666666613'::uuid,
    now() - interval '18 days'
  ),
  (
    '99999999-9999-4999-8999-999999999907'::uuid,
    '88888888-8888-4888-8888-888888880701'::uuid,
    array ['brake pads', 'brake cable'],
    '77777777-7777-4777-8777-777777777713'::uuid,
    '{"description":"Routine safety inspection completed."}'::jsonb,
    '66666666-6666-4666-8666-666666666621'::uuid,
    now() - interval '14 days'
  ),
  (
    '99999999-9999-4999-8999-999999999908'::uuid,
    '88888888-8888-4888-8888-888888880805'::uuid,
    array ['chain', 'cassette'],
    '77777777-7777-4777-8777-777777777716'::uuid,
    '{"description":"Cleaned and lubricated the drivetrain."}'::jsonb,
    '66666666-6666-4666-8666-666666666622'::uuid,
    now() - interval '22 days'
  );