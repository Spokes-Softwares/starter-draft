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
import { createAssetTypeAction } from "./create-asset-type-action";

const createdAssetTypeNames: string[] = [];

afterEach(async () => {
  if (createdAssetTypeNames.length === 0) return;
  const admin = createAdminTestClient();
  await admin
    .from("asset_types")
    .delete()
    .in("asset_type", createdAssetTypeNames);
  createdAssetTypeNames.length = 0;
});

describe("createAssetTypeAction", () => {
  test("01 - tenant creates an asset type for own tenant", async () => {
    const assetTypeName = `Vitest Asset Type ${crypto.randomUUID()}`;
    createdAssetTypeNames.push(assetTypeName);

    const result = await createAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: assetTypeName,
        metadata: {
          description: "Lightweight bike for paved roads",
          additionalInformation: "Fitted with drop handlebars",
        },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, returnData: assetTypeName });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_types")
      .select("asset_type, tenant_id, metadata")
      .eq("asset_type", assetTypeName)
      .single();

    expect(row?.asset_type).toBe(assetTypeName);
    expect(row?.tenant_id).toBe(TENANT_ONE_ID);
    expect(row?.metadata).toEqual({
      description: "Lightweight bike for paved roads",
      additionalInformation: "Fitted with drop handlebars",
    });
  });

  test("02 - tenant cannot create an asset type for another tenant", async () => {
    const assetTypeName = `Vitest Cross Tenant ${crypto.randomUUID()}`;
    createdAssetTypeNames.push(assetTypeName);

    const result = await createAssetTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: assetTypeName,
        metadata: { description: "Should be denied by RLS" },
      },
      TENANT_TWO_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });

  test("03 - hub user cannot create an asset type", async () => {
    const assetTypeName = `Vitest Hub User ${crypto.randomUUID()}`;
    createdAssetTypeNames.push(assetTypeName);

    const result = await createAssetTypeAction(
      await signedInClient(HUB_USER_EMAIL),
      {
        name: assetTypeName,
        metadata: { description: "Should be denied by RLS" },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });
});
