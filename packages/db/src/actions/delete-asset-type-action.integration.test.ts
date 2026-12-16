import { afterEach, describe, expect, test } from "vitest";
import {
  HUB_ONE_ID,
  HUB_USER_EMAIL,
  TENANT_EMAIL,
  TENANT_ONE_ID,
  TENANT_TWO_ID,
} from "../integration-tests/fixtures";
import {
  createAdminTestClient,
  deleteTestAssets,
  insertTestAsset,
  signedInClient,
} from "../integration-tests/test-helpers";
import { deleteAssetTypeAction } from "./delete-asset-type-action";

const createdAssetIds: string[] = [];
const createdAssetTypeIds: string[] = [];

afterEach(async () => {
  await deleteTestAssets(createdAssetIds, createdAssetTypeIds);
});

async function seedAssetType(tenantId: string, name: string) {
  const admin = createAdminTestClient();
  const { data, error } = await admin
    .from("asset_types")
    .insert({
      asset_type: name,
      tenant_id: tenantId,
      metadata: { description: "Temporary asset type for delete test" },
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("Failed to seed asset type");
  createdAssetTypeIds.push(data.id);
  return data.id;
}

async function assetTypeExists(assetTypeId: string) {
  const admin = createAdminTestClient();
  const { data: row } = await admin
    .from("asset_types")
    .select("id")
    .eq("id", assetTypeId)
    .maybeSingle();
  return row !== null;
}

describe("deleteAssetTypeAction", () => {
  test("01 - tenant deletes own unused asset type", async () => {
    const assetTypeId = await seedAssetType(
      TENANT_ONE_ID,
      `Vitest Delete Own ${crypto.randomUUID()}`,
    );

    const result = await deleteAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_ONE_ID,
      assetTypeId,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true });
    expect(await assetTypeExists(assetTypeId)).toBe(false);
  });

  test("02 - blocks deletion when asset type is assigned to an asset", async () => {
    /* Uses a throwaway asset rather than a seeded one: the foreign key cascades,
     so a regression here would otherwise wipe seeded assets. */
    const { assetId, assetTypeId } = await insertTestAsset({
      hubId: HUB_ONE_ID,
      tenantId: TENANT_ONE_ID,
      referenceTag: `VITEST-TYPE-${crypto.randomUUID()}`,
    });
    createdAssetIds.push(assetId);
    createdAssetTypeIds.push(assetTypeId);

    const result = await deleteAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_ONE_ID,
      assetTypeId,
    );

    expect(result.error).toBe(
      "Cannot delete this asset type because it is currently assigned to one or more assets. Please re-assign these assets to a different type.",
    );
    expect(result.data).toBeUndefined();
    expect(await assetTypeExists(assetTypeId)).toBe(true);

    const admin = createAdminTestClient();
    const { data: asset } = await admin
      .from("assets")
      .select("id")
      .eq("id", assetId)
      .maybeSingle();

    expect(asset?.id).toBe(assetId);
  });

  test("03 - cannot delete asset type with mismatched tenant ID", async () => {
    const assetTypeId = await seedAssetType(
      TENANT_ONE_ID,
      `Vitest Delete Wrong Tenant ${crypto.randomUUID()}`,
    );

    const result = await deleteAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_TWO_ID,
      assetTypeId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
    expect(await assetTypeExists(assetTypeId)).toBe(true);
  });

  test("04 - hub user cannot delete a tenant asset type", async () => {
    const assetTypeId = await seedAssetType(
      TENANT_ONE_ID,
      `Vitest Delete Hub Denied ${crypto.randomUUID()}`,
    );

    const result = await deleteAssetTypeAction(
      await signedInClient(HUB_USER_EMAIL),
      TENANT_ONE_ID,
      assetTypeId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
    expect(await assetTypeExists(assetTypeId)).toBe(true);
  });
});
