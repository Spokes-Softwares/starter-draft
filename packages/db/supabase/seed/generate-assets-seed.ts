import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * OPTIONAL VOLUME HELPER — not part of the seed path.
 *
 * Hand-written supabase/assets-seed.sql is what db reset loads.
 * This file is dormant reference code for later high-volume demos.
 * It is not wired in package.json or db:reset. Re-add a script only
 * when you intentionally want volume SQL (prefer a *.volume.sql output
 * so you do not overwrite the committed minimal seed).
 *
 * Depends on fixed tenant/hub ids from auth + tenant-hub seeds.
 */

const HUBS = [
  {
    id: "55555555-5555-4555-8555-555555555551",
    tenantId: "44444444-4444-4444-8444-444444444441",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555552",
    tenantId: "44444444-4444-4444-8444-444444444441",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555553",
    tenantId: "44444444-4444-4444-8444-444444444441",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555554",
    tenantId: "44444444-4444-4444-8444-444444444441",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    tenantId: "44444444-4444-4444-8444-444444444441",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555556",
    tenantId: "44444444-4444-4444-8444-444444444441",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555557",
    tenantId: "44444444-4444-4444-8444-444444444442",
    assetCount: 100,
  },
  {
    id: "55555555-5555-4555-8555-555555555558",
    tenantId: "44444444-4444-4444-8444-444444444442",
    assetCount: 100,
  },
] as const;

const ASSET_TYPES = ["Bike", "E-Bike", "Cargo"] as const;
const SERVICE_STATUSES = [
  "in service",
  "out of service",
  "awaiting parts",
  "monitor",
] as const;

function sqlString(value: string) {
  return `'${value.replaceAll("'", "''")}'`;
}

function uuid(value: string) {
  return `'${value}'::uuid`;
}

const tenantIds = [...new Set(HUBS.map((hub) => hub.tenantId))];

const assetTypeRows = tenantIds.flatMap((tenantId) =>
  ASSET_TYPES.map(
    (assetType) => `(${uuid(tenantId)}, ${sqlString(assetType)})`,
  ),
);

const statusRows = tenantIds.flatMap((tenantId) =>
  SERVICE_STATUSES.map(
    (status) => `(${uuid(tenantId)}, ${sqlString(status)})`,
  ),
);

const assetValueRows = HUBS.flatMap((hub) =>
  Array.from({ length: hub.assetCount }, (_, index) => {
    const assetType = ASSET_TYPES[index % ASSET_TYPES.length] ?? ASSET_TYPES[0];
    const status = SERVICE_STATUSES[index % SERVICE_STATUSES.length] ?? SERVICE_STATUSES[0];
    const tag = `VOL-H${hub.id.slice(-1)}-${String(index + 1).padStart(4, "0")}`;
    return `(${sqlString(tag)}, ${sqlString(assetType)}, ${sqlString(status)}, ${uuid(hub.id)}, ${uuid(hub.tenantId)}, ${index})`;
  }),
);

const sql = `-- OPTIONAL volume output from generate-assets-seed.ts
-- Not loaded by db reset. Prefer writing to assets-seed.volume.sql.

insert into public.asset_types (tenant_id, asset_type)
values
  ${assetTypeRows.join(",\n  ")};

insert into public.asset_service_status (tenant_id, service_name)
values
  ${statusRows.join(",\n  ")}
on conflict (tenant_id, service_name) do nothing;

insert into public.assets (reference_tag, asset_type, service_status, hub_id, created_at)
select
  v.reference_tag,
  t.id,
  s.id,
  v.hub_id,
  now() - ((v.rn % 180) * interval '1 day')
from (
  values
    ${assetValueRows.join(",\n    ")}
) as v(reference_tag, asset_type_name, service_status, hub_id, tenant_id, rn)
join public.asset_types t
  on t.asset_type = v.asset_type_name
 and t.tenant_id = v.tenant_id
join public.asset_service_status s
  on s.service_name = v.service_status
 and s.tenant_id = v.tenant_id;
`;

const outputPath = resolve(process.cwd(), "supabase/assets-seed.volume.sql");
writeFileSync(outputPath, sql, "utf8");
console.log(`Wrote volume assets seed to ${outputPath}`);
