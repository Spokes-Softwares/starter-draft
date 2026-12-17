import { afterEach, describe, expect, test } from "vitest";
import {
  HUB_ONE_ID,
  HUB_SEVEN_ID,
  HUB_TWO_ID,
  OPERATOR_EMAIL,
  TENANT_EMAIL,
  TENANT_ONE_ID,
  TENANT_TWO_ID,
} from "../../integration-tests/fixtures";
import {
  createAdminTestClient,
  deleteTestAssets,
  ensureServiceStatus,
  insertTestAsset,
  signedInClient,
} from "../../integration-tests/test-helpers";
import { listTenantAssetStatusTrend } from "./list-tenant-asset-status-trend";

const createdAssetIds: string[] = [];
const createdAssetTypeIds: string[] = [];

afterEach(async () => {
  await deleteTestAssets(createdAssetIds, createdAssetTypeIds);
});

async function insertAsset(input: {
  hubId: string;
  tenantId: string;
  referenceTag: string;
  createdAt: string;
  serviceStatus?: string;
}) {
  const { assetId, assetTypeId } = await insertTestAsset(input);
  createdAssetIds.push(assetId);
  createdAssetTypeIds.push(assetTypeId);
  return { assetId, assetTypeId };
}

function bucketKey(value: string) {
  return value.slice(0, 10);
}

function rowKey(row: {
  bucket: string;
  hub_id: string;
  service_name: string;
}) {
  return `${bucketKey(row.bucket)}:${row.hub_id}:${row.service_name}`;
}

describe("listTenantAssetStatusTrend", () => {
  test("01 - counts assets per hub and status at each day end", async () => {
    const client = await signedInClient(OPERATOR_EMAIL);
    const before = await listTenantAssetStatusTrend(
      client,
      TENANT_ONE_ID,
      "day",
      7,
    );
    const beforeByHubBucketStatus = new Map(
      before.map((row) => [rowKey(row), row.asset_count]),
    );

    const createdAt = new Date();
    createdAt.setUTCHours(12, 0, 0, 0);
    createdAt.setUTCDate(createdAt.getUTCDate() - 5);

    const flippedAt = new Date(createdAt);
    flippedAt.setUTCDate(flippedAt.getUTCDate() + 2);

    const { assetId } = await insertAsset({
      hubId: HUB_ONE_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: "Vitest status trend",
      createdAt: createdAt.toISOString(),
      serviceStatus: "in service",
    });

    const admin = createAdminTestClient();
    const outOfServiceId = await ensureServiceStatus(
      TENANT_ONE_ID,
      "out of service",
    );
    await admin.from("asset_service_status_events").insert({
      asset_id: assetId,
      service_status: outOfServiceId,
      changed_at: flippedAt.toISOString(),
    });

    const after = await listTenantAssetStatusTrend(
      client,
      TENANT_ONE_ID,
      "day",
      7,
    );

    const buckets = [...new Set(after.map((row) => bucketKey(row.bucket)))];
    expect(buckets).toHaveLength(7);
    expect(after.every((row) => row.hub_id && row.hub_name)).toBe(true);

    for (const row of after) {
      const key = rowKey(row);
      const baseline = beforeByHubBucketStatus.get(key) ?? 0;
      const bucketDate = new Date(`${bucketKey(row.bucket)}T00:00:00.000Z`);
      const createdDay = new Date(
        Date.UTC(
          createdAt.getUTCFullYear(),
          createdAt.getUTCMonth(),
          createdAt.getUTCDate(),
        ),
      );
      const flipDay = new Date(
        Date.UTC(
          flippedAt.getUTCFullYear(),
          flippedAt.getUTCMonth(),
          flippedAt.getUTCDate(),
        ),
      );

      if (row.hub_id !== HUB_ONE_ID) {
        expect(row.asset_count).toBe(baseline);
        continue;
      }

      if (bucketDate < createdDay) {
        expect(row.asset_count).toBe(baseline);
      } else if (bucketDate < flipDay) {
        if (row.service_name === "in service") {
          expect(row.asset_count).toBe(baseline + 1);
        } else {
          expect(row.asset_count).toBe(baseline);
        }
      } else if (row.service_name === "out of service") {
        expect(row.asset_count).toBe(baseline + 1);
      } else if (row.service_name === "in service") {
        expect(row.asset_count).toBe(baseline);
      }
    }
  }, 30_000);

  test("02 - hub and asset type filters narrow the counted assets", async () => {
    const client = await signedInClient(OPERATOR_EMAIL);

    const hubOne = await insertAsset({
      hubId: HUB_ONE_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: "Vitest trend hub one",
      createdAt: new Date().toISOString(),
      serviceStatus: "in service",
    });
    await insertAsset({
      hubId: HUB_TWO_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: "Vitest trend hub two",
      createdAt: new Date().toISOString(),
      serviceStatus: "in service",
    });

    const filteredByHub = await listTenantAssetStatusTrend(
      client,
      TENANT_ONE_ID,
      "day",
      1,
      { hubId: HUB_ONE_ID, assetTypeId: hubOne.assetTypeId },
    );

    expect(filteredByHub.every((row) => row.hub_id === HUB_ONE_ID)).toBe(true);

    const inService = filteredByHub.find(
      (row) => row.service_name === "in service",
    );
    expect(inService?.asset_count).toBeGreaterThanOrEqual(1);

    const filteredWrongType = await listTenantAssetStatusTrend(
      client,
      TENANT_ONE_ID,
      "day",
      1,
      {
        hubId: HUB_ONE_ID,
        assetTypeId: "99999999-9999-4999-8999-999999999999",
      },
    );
    expect(
      filteredWrongType.every((row) => row.asset_count === 0),
    ).toBe(true);
  }, 30_000);

  test("03 - returns separate rows per hub for the same status", async () => {
    const client = await signedInClient(OPERATOR_EMAIL);

    await insertAsset({
      hubId: HUB_ONE_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: "Vitest trend per hub one",
      createdAt: new Date().toISOString(),
      serviceStatus: "out of service",
    });
    await insertAsset({
      hubId: HUB_TWO_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: "Vitest trend per hub two",
      createdAt: new Date().toISOString(),
      serviceStatus: "out of service",
    });

    const rows = await listTenantAssetStatusTrend(
      client,
      TENANT_ONE_ID,
      "day",
      1,
    );

    const outOfService = rows.filter(
      (row) => row.service_name === "out of service",
    );
    const hubIds = new Set(outOfService.map((row) => row.hub_id));

    expect(hubIds.has(HUB_ONE_ID)).toBe(true);
    expect(hubIds.has(HUB_TWO_ID)).toBe(true);

    const hubOne = outOfService.find((row) => row.hub_id === HUB_ONE_ID);
    const hubTwo = outOfService.find((row) => row.hub_id === HUB_TWO_ID);
    expect(hubOne?.asset_count).toBeGreaterThanOrEqual(1);
    expect(hubTwo?.asset_count).toBeGreaterThanOrEqual(1);
    expect(hubOne?.hub_name).toBeTruthy();
    expect(hubTwo?.hub_name).toBeTruthy();
  }, 30_000);

  test("04 - tenant cannot read trend counts for another tenant", async () => {
    await insertAsset({
      hubId: HUB_SEVEN_ID,
      tenantId: TENANT_TWO_ID,
      referenceTag: "Vitest other tenant trend",
      createdAt: new Date().toISOString(),
      serviceStatus: "in service",
    });

    const client = await signedInClient(TENANT_EMAIL);
    const rows = await listTenantAssetStatusTrend(
      client,
      TENANT_TWO_ID,
      "day",
      1,
    );

    expect(rows).toEqual([]);
  });
});
