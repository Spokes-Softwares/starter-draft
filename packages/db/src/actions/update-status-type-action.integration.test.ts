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
import { updateStatusTypeAction } from "./update-status-type-action";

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
      metadata: { description: "Initial description" },
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("Failed to seed status");
  createdStatusIds.push(data.id);
  return data.id;
}

describe("updateStatusTypeAction", () => {
  test("01 - tenant updates own status type", async () => {
    const statusId = await seedStatus(
      TENANT_ONE_ID,
      `Vitest Update Own ${crypto.randomUUID()}`,
    );
    const updatedName = `Vitest Updated ${crypto.randomUUID()}`;

    const result = await updateStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: updatedName,
        metadata: {
          description: "Updated description",
          additionalInformation: "Updated notes",
        },
      },
      TENANT_ONE_ID,
      statusId,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, returnData: updatedName });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_service_status")
      .select("service_name, metadata")
      .eq("id", statusId)
      .single();

    expect(row?.service_name).toBe(updatedName);
    expect(row?.metadata).toEqual({
      description: "Updated description",
      additionalInformation: "Updated notes",
    });
  });

  test("02 - cannot update status type with mismatched tenant ID", async () => {
    const statusId = await seedStatus(
      TENANT_ONE_ID,
      `Vitest Update Wrong Tenant ${crypto.randomUUID()}`,
    );

    const result = await updateStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: `Should Not Apply ${crypto.randomUUID()}`,
        metadata: { description: "Should fail" },
      },
      TENANT_TWO_ID,
      statusId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });

  test("03 - hub user cannot update a tenant status type", async () => {
    const statusId = await seedStatus(
      TENANT_ONE_ID,
      `Vitest Update Hub Denied ${crypto.randomUUID()}`,
    );

    const result = await updateStatusTypeAction(
      await signedInClient(HUB_USER_EMAIL),
      {
        name: `Hub Denied ${crypto.randomUUID()}`,
        metadata: { description: "Should fail" },
      },
      TENANT_ONE_ID,
      statusId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });
});
