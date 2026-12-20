import { afterEach, describe, expect, test } from "vitest";
import {
  HUB_ONE_ID,
  HUB_SEVEN_ID,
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
import { listHubMonthlyInServiceCounts } from "./list-hub-monthly-in-service-counts";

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
  return assetId;
}

function monthKey(value: string) {
  return value.slice(0, 7);
}

describe("listHubMonthlyInServiceCounts", () => {
  test("01 - counts in-service assets at each month end for tenant hubs", async () => {
    const client = await signedInClient(OPERATOR_EMAIL);
    const before = await listHubMonthlyInServiceCounts(
      client,
      TENANT_ONE_ID,
      6,
    );
    const beforeByMonth = new Map(
      before
        .filter((row) => row.hub_id === HUB_ONE_ID)
        .map((row) => [monthKey(row.month), row.in_service_count]),
    );

    const createdAt = new Date();
    createdAt.setUTCDate(15);
    createdAt.setUTCHours(12, 0, 0, 0);
    createdAt.setUTCMonth(createdAt.getUTCMonth() - 5);

    const flippedAt = new Date(createdAt);
    flippedAt.setUTCMonth(flippedAt.getUTCMonth() + 3);

    const assetId = await insertAsset({
      hubId: HUB_ONE_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: "Vitest monthly in-service",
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

    const after = await listHubMonthlyInServiceCounts(client, TENANT_ONE_ID, 6);
    const hubOneRows = after.filter((row) => row.hub_id === HUB_ONE_ID);
    expect(hubOneRows).toHaveLength(6);

    for (const row of hubOneRows) {
      const key = monthKey(row.month);
      const baseline = beforeByMonth.get(key) ?? 0;
      const monthDate = new Date(`${key}-01T00:00:00.000Z`);
      const createdMonth = new Date(
        Date.UTC(createdAt.getUTCFullYear(), createdAt.getUTCMonth(), 1),
      );
      const flipMonth = new Date(
        Date.UTC(flippedAt.getUTCFullYear(), flippedAt.getUTCMonth(), 1),
      );

      if (monthDate < createdMonth) {
        expect(row.in_service_count).toBe(baseline);
      } else if (monthDate < flipMonth) {
        expect(row.in_service_count).toBe(baseline + 1);
      } else {
        expect(row.in_service_count).toBe(baseline);
      }
    }
  }, 30_000);

  test("02 - tenant cannot read counts for another tenant", async () => {
    await insertAsset({
      hubId: HUB_SEVEN_ID,
      tenantId: TENANT_TWO_ID,
      referenceTag: "Vitest other tenant monthly",
      createdAt: new Date().toISOString(),
      serviceStatus: "in service",
    });

    const client = await signedInClient(TENANT_EMAIL);
    const rows = await listHubMonthlyInServiceCounts(client, TENANT_TWO_ID, 6);

    expect(rows).toEqual([]);
  });
});
