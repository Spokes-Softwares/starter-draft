import { afterEach, describe, expect, test } from "vitest";
import {
  HUB_USER_EMAIL,
  TENANT_EMAIL,
  TENANT_ONE_ID,
  TENANT_TWO_ID,
} from "../integration-tests/fixtures";
import {
  createAdminTestClient,
  signedInClient,
} from "../integration-tests/test-helpers";
import { updateAssetTypeAction } from "./update-asset-type-action";

const createdAssetTypeIds: string[] = [];

afterEach(async () => {
  if (createdAssetTypeIds.length === 0) return;
  const admin = createAdminTestClient();
  await admin.from("asset_types").delete().in("id", createdAssetTypeIds);
  createdAssetTypeIds.length = 0;
});

async function seedAssetType(tenantId: string, name: string) {
  const admin = createAdminTestClient();
  const { data, error } = await admin
    .from("asset_types")
    .insert({
      asset_type: name,
      tenant_id: tenantId,
      metadata: { description: "Initial description" },
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("Failed to seed asset type");
  createdAssetTypeIds.push(data.id);
  return data.id;
}

async function readAssetType(assetTypeId: string) {
  const admin = createAdminTestClient();
  const { data: row } = await admin
    .from("asset_types")
    .select("asset_type, metadata")
    .eq("id", assetTypeId)
    .single();
  return row;
}

describe("updateAssetTypeAction", () => {
  test("01 - tenant updates own asset type", async () => {
    const assetTypeId = await seedAssetType(
      TENANT_ONE_ID,
      `Vitest Update Own ${crypto.randomUUID()}`,
    );
    const updatedName = `Vitest Updated ${crypto.randomUUID()}`;

    const result = await updateAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: updatedName,
        metadata: {
          description: "Updated description",
          additionalInformation: "Updated notes",
        },
      },
      TENANT_ONE_ID,
      assetTypeId,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, returnData: updatedName });

    const row = await readAssetType(assetTypeId);
    expect(row?.asset_type).toBe(updatedName);
    expect(row?.metadata).toEqual({
      description: "Updated description",
      additionalInformation: "Updated notes",
    });
  });

  test("02 - cannot update asset type with mismatched tenant ID", async () => {
    const originalName = `Vitest Update Wrong Tenant ${crypto.randomUUID()}`;
    const assetTypeId = await seedAssetType(TENANT_ONE_ID, originalName);

    const result = await updateAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: `Should Not Apply ${crypto.randomUUID()}`,
        metadata: { description: "Should fail" },
      },
      TENANT_TWO_ID,
      assetTypeId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const row = await readAssetType(assetTypeId);
    expect(row?.asset_type).toBe(originalName);
  });

  test("03 - hub user cannot update a tenant asset type", async () => {
    const originalName = `Vitest Update Hub Denied ${crypto.randomUUID()}`;
    const assetTypeId = await seedAssetType(TENANT_ONE_ID, originalName);

    const result = await updateAssetTypeAction(
      await signedInClient(HUB_USER_EMAIL),
      {
        name: `Hub Denied ${crypto.randomUUID()}`,
        metadata: { description: "Should fail" },
      },
      TENANT_ONE_ID,
      assetTypeId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const row = await readAssetType(assetTypeId);
    expect(row?.asset_type).toBe(originalName);
  });
});
