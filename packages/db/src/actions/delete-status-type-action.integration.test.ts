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
import { deleteStatusTypeAction } from "./delete-status-type-action";

const createdStatusIds: string[] = [];

afterEach(async () => {
  if (createdStatusIds.length === 0) return;
  const admin = createAdminTestClient();
  await admin.from("asset_service_status").delete().in("id", createdStatusIds);
  createdStatusIds.length = 0;
});

async function seedStatus(tenantId: string, name: string) {
  const admin = createAdminTestClient();
  const { data, error } = await admin
    .from("asset_service_status")
    .insert({
      service_name: name,
      tenant_id: tenantId,
      metadata: { description: "Temporary status for delete test" },
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("Failed to seed status");
  createdStatusIds.push(data.id);
  return data.id;
}

describe("deleteStatusTypeAction", () => {
  test("01 - tenant deletes own unused status type", async () => {
    const statusId = await seedStatus(
      TENANT_ONE_ID,
      `Vitest Delete Own ${crypto.randomUUID()}`,
    );

    const result = await deleteStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_ONE_ID,
      statusId,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_service_status")
      .select("id")
      .eq("id", statusId)
      .maybeSingle();

    expect(row).toBeNull();
  });

  test("02 - blocks deletion when status type is assigned to an asset", async () => {
    const admin = createAdminTestClient();
    const { data: existingAsset } = await admin
      .from("assets")
      .select("service_status, tenant_hubs!inner(tenant_id)")
      .eq("tenant_hubs.tenant_id", TENANT_ONE_ID)
      .limit(1)
      .single();

    expect(existingAsset?.service_status).toBeTruthy();

    const result = await deleteStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_ONE_ID,
      existingAsset!.service_status,
    );

    expect(result.error).toBe(
      "Cannot delete this status because it is currently assigned to one or more assets. Please re-assign these assets to a different status.",
    );
    expect(result.data).toBeUndefined();
  });

  test("03 - cannot delete status type with mismatched tenant ID", async () => {
    const statusId = await seedStatus(
      TENANT_ONE_ID,
      `Vitest Delete Wrong Tenant ${crypto.randomUUID()}`,
    );

    const result = await deleteStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_TWO_ID,
      statusId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });

  test("04 - hub user cannot delete a tenant status type", async () => {
    const statusId = await seedStatus(
      TENANT_ONE_ID,
      `Vitest Delete Hub Denied ${crypto.randomUUID()}`,
    );

    const result = await deleteStatusTypeAction(
      await signedInClient(HUB_USER_EMAIL),
      TENANT_ONE_ID,
      statusId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });
});
