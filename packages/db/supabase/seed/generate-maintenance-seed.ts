import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * OPTIONAL VOLUME HELPER — not part of the seed path.
 *
 * Hand-written supabase/maintenance-seed.sql is what db reset loads.
 * This file is dormant reference code for later high-volume demos.
 * It is not wired in package.json or db:reset. Re-add a script only
 * when you intentionally want volume SQL (prefer a *.volume.sql output
 * so you do not overwrite the committed minimal seed).
 *
 * Assumes assets already exist and hub_users ids match tenant-hub-seed.sql.
 */

const TENANTS = [
  "44444444-4444-4444-8444-444444444441",
  "44444444-4444-4444-8444-444444444442",
] as const;

const MAINTENANCE_TIER_NAMES = [
  "Safety check",
  "Brake service",
  "Full service",
] as const;

const MAINTENANCE_TIER_IDS = [
  [
    "66666666-6666-4666-8666-666666666611",
    "66666666-6666-4666-8666-666666666612",
    "66666666-6666-4666-8666-666666666613",
  ],
  [
    "66666666-6666-4666-8666-666666666621",
    "66666666-6666-4666-8666-666666666622",
    "66666666-6666-4666-8666-666666666623",
  ],
] as const;

function sqlString(value: string) {
  return `'${value.replaceAll("'", "''")}'`;
}

function uuid(value: string) {
  return `'${value}'::uuid`;
}

const maintenanceTierRows = TENANTS.flatMap((tenantId, tenantIndex) => {
  const ids = MAINTENANCE_TIER_IDS[tenantIndex];
  if (!ids) {
    throw new Error(`Missing tier ids for tenant index ${tenantIndex}`);
  }
  return MAINTENANCE_TIER_NAMES.map((tierName, tierIndex) => {
    const id = ids[tierIndex];
    if (!id) {
      throw new Error(
        `Missing tier id for tenant ${tenantIndex}, tier ${tierIndex}`,
      );
    }
    return `(${uuid(id)}, ${sqlString(tierName)}, ${uuid(tenantId)})`;
  });
});

const sql = `-- OPTIONAL volume output from generate-maintenance-seed.ts
-- Not loaded by db reset. Prefer writing to maintenance-seed.volume.sql.
-- Simple rule: every 4th asset gets one maintenance record.

insert into public.asset_maintenance_tier (id, maintenance_tier_name, tenant_id)
values
  ${maintenanceTierRows.join(",\n  ")};

with numbered_assets as (
  select
    a.id as asset_id,
    a.hub_id,
    th.tenant_id,
    row_number() over (order by a.hub_id, a.reference_tag, a.id) as rn
  from public.assets a
  join public.tenant_hubs th on th.id = a.hub_id
)
insert into public.maintenance_records (
  asset_id,
  parts,
  created_by,
  metadata,
  maintenance_tier,
  created_at
)
select
  na.asset_id,
  array['brake pads', 'brake cable'],
  hu.id,
  jsonb_build_object('description', 'Volume seed maintenance record.'),
  amt.id,
  now() - (((na.rn % 400) + 1) * interval '1 day')
from numbered_assets na
join public.hub_users hu
  on hu.hub_id = na.hub_id
 and hu.user_role = 'admin'
join public.asset_maintenance_tier amt
  on amt.tenant_id = na.tenant_id
 and amt.maintenance_tier_name = 'Safety check'
where na.rn % 4 = 0;
`;

const outputPath = resolve(
  process.cwd(),
  "supabase/maintenance-seed.volume.sql",
);
writeFileSync(outputPath, sql, "utf8");
console.log(`Wrote volume maintenance seed to ${outputPath}`);
