-- Deterministic asset seed (local development only)
-- Depends on tenant-hub-seed.sql.
-- Per-hub counts: Hub1=12, Hub2=8, Hub3=15, Hub4=20, Hub5=10, Hub6=6, Hub7=14, Hub8=9 (94 total).
-- Initial asset_service_status_events rows come from the assets insert trigger.

insert into public.asset_types (id, tenant_id, asset_type, metadata)
values
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, '44444444-4444-4444-8444-444444444441'::uuid, 'Bike', '{"description":"A regular mechanical pedal bike. A simple machine!"}'::jsonb),
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, '44444444-4444-4444-8444-444444444441'::uuid, 'E-Bike', '{"description":"A pedal assist bike with a maximumum of 250w motor","additionalInformation":"Electronic shifting does not count as an e-bike"}'::jsonb),
  ('aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, '44444444-4444-4444-8444-444444444441'::uuid, 'Cargo', '{"description":"A heavy duty pedal bike with a storage space for luggage or other items"}'::jsonb),
  ('aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, '44444444-4444-4444-8444-444444444442'::uuid, 'Bike', '{"description":"A regular mechanical pedal bike. A simple machine!"}'::jsonb),
  ('aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, '44444444-4444-4444-8444-444444444442'::uuid, 'E-Bike', '{"description":"A pedal assist bike with a maximumum of 250w motor","additionalInformation":"Electronic shifting does not count as an e-bike"}'::jsonb),
  ('aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, '44444444-4444-4444-8444-444444444442'::uuid, 'Cargo', '{"description":"A heavy duty pedal bike with a storage space for luggage or other items"}'::jsonb);

insert into public.asset_service_status (id, tenant_id, service_name, metadata)
values
  (
    'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid,
    '44444444-4444-4444-8444-444444444441'::uuid,
    'in service',
    '{"description":"Asset is active, roadworthy, and available for use.","additionalInformation":"Must have passed its most recent scheduled safety check.","colour":"green"}'::jsonb
  ),
  (
    'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid,
    '44444444-4444-4444-8444-444444444441'::uuid,
    'out of service',
    '{"description":"Asset is temporarily removed from the fleet and cannot be used.","additionalInformation":"Tag the asset in the workshop until a mechanic clears it for return to service.","colour":"red"}'::jsonb
  ),
  (
    'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid,
    '44444444-4444-4444-8444-444444444441'::uuid,
    'awaiting parts',
    '{"description":"Asset is sidelined pending delivery of replacement components.","additionalInformation":"Add which parts are needed and roughly how long arrival of parts will take","colour":"amber"}'::jsonb
  ),
  (
    'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid,
    '44444444-4444-4444-8444-444444444441'::uuid,
    'monitor',
    '{"description":"Asset remains usable but has a minor issue that should be checked regularly.","additionalInformation":"Inspect at the next routine check or escalate to out of service if wear worsens.","colour":"blue"}'::jsonb
  ),
  (
    'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid,
    '44444444-4444-4444-8444-444444444442'::uuid,
    'in service',
    '{"description":"Asset is operational and ready for deployment.","additionalInformation":"Cleared for daily hub operations and rider assignment.","colour":"teal"}'::jsonb
  ),
  (
    'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid,
    '44444444-4444-4444-8444-444444444442'::uuid,
    'out of service',
    '{"description":"Asset is offline due to a fault or safety concern.","additionalInformation":"Keep isolated from active fleet stock until repaired and signed off.","colour":"orange"}'::jsonb
  ),
  (
    'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid,
    '44444444-4444-4444-8444-444444444442'::uuid,
    'awaiting parts',
    '{"description":"Asset repair is on hold while replacement parts are on order.","additionalInformation":"Update status once parts arrive and workshop time is scheduled.","colour":"purple"}'::jsonb
  ),
  (
    'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid,
    '44444444-4444-4444-8444-444444444442'::uuid,
    'monitor',
    '{"description":"Asset is in use with a known minor issue being tracked.","additionalInformation":"Review during weekly hub inspections.","colour":"slate"}'::jsonb
  );

insert into public.assets (id, hub_id, reference_tag, asset_type, service_status, created_at)
values
  ('88888888-8888-4888-8888-888888880101'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A01', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '10 days'),
  ('88888888-8888-4888-8888-888888880102'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A02', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '13 days'),
  ('88888888-8888-4888-8888-888888880103'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A03', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '16 days'),
  ('88888888-8888-4888-8888-888888880104'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A04', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '19 days'),
  ('88888888-8888-4888-8888-888888880105'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A05', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '22 days'),
  ('88888888-8888-4888-8888-888888880106'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A06', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '25 days'),
  ('88888888-8888-4888-8888-888888880107'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A07', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '28 days'),
  ('88888888-8888-4888-8888-888888880108'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A08', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '31 days'),
  ('88888888-8888-4888-8888-888888880109'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A09', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '34 days'),
  ('88888888-8888-4888-8888-888888880110'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A10', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '37 days'),
  ('88888888-8888-4888-8888-888888880111'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A11', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '40 days'),
  ('88888888-8888-4888-8888-888888880112'::uuid, '55555555-5555-4555-8555-555555555551'::uuid, 'H1-A12', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '43 days'),
  ('88888888-8888-4888-8888-888888880201'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A01', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '17 days'),
  ('88888888-8888-4888-8888-888888880202'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A02', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '20 days'),
  ('88888888-8888-4888-8888-888888880203'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A03', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '23 days'),
  ('88888888-8888-4888-8888-888888880204'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A04', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '26 days'),
  ('88888888-8888-4888-8888-888888880205'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A05', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '29 days'),
  ('88888888-8888-4888-8888-888888880206'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A06', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '32 days'),
  ('88888888-8888-4888-8888-888888880207'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A07', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '35 days'),
  ('88888888-8888-4888-8888-888888880208'::uuid, '55555555-5555-4555-8555-555555555552'::uuid, 'H2-A08', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '38 days'),
  ('88888888-8888-4888-8888-888888880301'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A01', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '24 days'),
  ('88888888-8888-4888-8888-888888880302'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A02', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '27 days'),
  ('88888888-8888-4888-8888-888888880303'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A03', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '30 days'),
  ('88888888-8888-4888-8888-888888880304'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A04', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '33 days'),
  ('88888888-8888-4888-8888-888888880305'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A05', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '36 days'),
  ('88888888-8888-4888-8888-888888880306'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A06', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '39 days'),
  ('88888888-8888-4888-8888-888888880307'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A07', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '42 days'),
  ('88888888-8888-4888-8888-888888880308'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A08', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '45 days'),
  ('88888888-8888-4888-8888-888888880309'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A09', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '48 days'),
  ('88888888-8888-4888-8888-888888880310'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A10', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '51 days'),
  ('88888888-8888-4888-8888-888888880311'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A11', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '54 days'),
  ('88888888-8888-4888-8888-888888880312'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A12', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '57 days'),
  ('88888888-8888-4888-8888-888888880313'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A13', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '60 days'),
  ('88888888-8888-4888-8888-888888880314'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A14', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '63 days'),
  ('88888888-8888-4888-8888-888888880315'::uuid, '55555555-5555-4555-8555-555555555553'::uuid, 'H3-A15', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '66 days'),
  ('88888888-8888-4888-8888-888888880401'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A01', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '31 days'),
  ('88888888-8888-4888-8888-888888880402'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A02', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '34 days'),
  ('88888888-8888-4888-8888-888888880403'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A03', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '37 days'),
  ('88888888-8888-4888-8888-888888880404'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A04', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '40 days'),
  ('88888888-8888-4888-8888-888888880405'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A05', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '43 days'),
  ('88888888-8888-4888-8888-888888880406'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A06', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '46 days'),
  ('88888888-8888-4888-8888-888888880407'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A07', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '49 days'),
  ('88888888-8888-4888-8888-888888880408'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A08', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '52 days'),
  ('88888888-8888-4888-8888-888888880409'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A09', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '55 days'),
  ('88888888-8888-4888-8888-888888880410'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A10', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '58 days'),
  ('88888888-8888-4888-8888-888888880411'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A11', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '61 days'),
  ('88888888-8888-4888-8888-888888880412'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A12', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '64 days'),
  ('88888888-8888-4888-8888-888888880413'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A13', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '67 days'),
  ('88888888-8888-4888-8888-888888880414'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A14', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '70 days'),
  ('88888888-8888-4888-8888-888888880415'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A15', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '73 days'),
  ('88888888-8888-4888-8888-888888880416'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A16', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '76 days'),
  ('88888888-8888-4888-8888-888888880417'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A17', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '79 days'),
  ('88888888-8888-4888-8888-888888880418'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A18', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '82 days'),
  ('88888888-8888-4888-8888-888888880419'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A19', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '85 days'),
  ('88888888-8888-4888-8888-888888880420'::uuid, '55555555-5555-4555-8555-555555555554'::uuid, 'H4-A20', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '88 days'),
  ('88888888-8888-4888-8888-888888880501'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A01', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '38 days'),
  ('88888888-8888-4888-8888-888888880502'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A02', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '41 days'),
  ('88888888-8888-4888-8888-888888880503'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A03', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '44 days'),
  ('88888888-8888-4888-8888-888888880504'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A04', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '47 days'),
  ('88888888-8888-4888-8888-888888880505'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A05', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '50 days'),
  ('88888888-8888-4888-8888-888888880506'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A06', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '53 days'),
  ('88888888-8888-4888-8888-888888880507'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A07', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '56 days'),
  ('88888888-8888-4888-8888-888888880508'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A08', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '59 days'),
  ('88888888-8888-4888-8888-888888880509'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A09', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '62 days'),
  ('88888888-8888-4888-8888-888888880510'::uuid, '55555555-5555-4555-8555-555555555555'::uuid, 'H5-A10', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '65 days'),
  ('88888888-8888-4888-8888-888888880601'::uuid, '55555555-5555-4555-8555-555555555556'::uuid, 'H6-A01', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '45 days'),
  ('88888888-8888-4888-8888-888888880602'::uuid, '55555555-5555-4555-8555-555555555556'::uuid, 'H6-A02', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '48 days'),
  ('88888888-8888-4888-8888-888888880603'::uuid, '55555555-5555-4555-8555-555555555556'::uuid, 'H6-A03', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '51 days'),
  ('88888888-8888-4888-8888-888888880604'::uuid, '55555555-5555-4555-8555-555555555556'::uuid, 'H6-A04', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '54 days'),
  ('88888888-8888-4888-8888-888888880605'::uuid, '55555555-5555-4555-8555-555555555556'::uuid, 'H6-A05', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '57 days'),
  ('88888888-8888-4888-8888-888888880606'::uuid, '55555555-5555-4555-8555-555555555556'::uuid, 'H6-A06', 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '60 days'),
  ('88888888-8888-4888-8888-888888880701'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A01', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '45 days'),
  ('88888888-8888-4888-8888-888888880702'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A02', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '46 days'),
  ('88888888-8888-4888-8888-888888880703'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A03', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '47 days'),
  ('88888888-8888-4888-8888-888888880704'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A04', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '48 days'),
  ('88888888-8888-4888-8888-888888880705'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A05', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '49 days'),
  ('88888888-8888-4888-8888-888888880706'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A06', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '50 days'),
  ('88888888-8888-4888-8888-888888880707'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A07', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '51 days'),
  ('88888888-8888-4888-8888-888888880708'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A08', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '52 days'),
  ('88888888-8888-4888-8888-888888880709'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A09', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '53 days'),
  ('88888888-8888-4888-8888-888888880710'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A10', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '54 days'),
  ('88888888-8888-4888-8888-888888880711'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A11', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '55 days'),
  ('88888888-8888-4888-8888-888888880712'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A12', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '56 days'),
  ('88888888-8888-4888-8888-888888880713'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A13', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '57 days'),
  ('88888888-8888-4888-8888-888888880714'::uuid, '55555555-5555-4555-8555-555555555557'::uuid, 'H7-A14', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '58 days'),
  ('88888888-8888-4888-8888-888888880801'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A01', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '47 days'),
  ('88888888-8888-4888-8888-888888880802'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A02', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '48 days'),
  ('88888888-8888-4888-8888-888888880803'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A03', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '49 days'),
  ('88888888-8888-4888-8888-888888880804'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A04', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '50 days'),
  ('88888888-8888-4888-8888-888888880805'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A05', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '51 days'),
  ('88888888-8888-4888-8888-888888880806'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A06', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb02'::uuid, now() - interval '52 days'),
  ('88888888-8888-4888-8888-888888880807'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A07', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa01'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb03'::uuid, now() - interval '53 days'),
  ('88888888-8888-4888-8888-888888880808'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A08', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa02'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb04'::uuid, now() - interval '54 days'),
  ('88888888-8888-4888-8888-888888880809'::uuid, '55555555-5555-4555-8555-555555555558'::uuid, 'H8-A09', 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaa03'::uuid, 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbb01'::uuid, now() - interval '55 days');
