import { afterEach, describe, expect, test } from "vitest";
import {
  HUB_USER_EMAIL,
  TENANT_EMAIL,
  TENANT_ONE_ID,
  TENANT_TWO_ID,
  UNKNOWN_ID,
} from "../integration-tests/fixtures";
import {
  createAdminTestClient,
  signedInClient,
} from "../integration-tests/test-helpers";
import { updatePlanAction } from "./update-existing-plan-action";

const createdPlanIds: string[] = [];

afterEach(async () => {
  if (createdPlanIds.length === 0) return;
  const admin = createAdminTestClient();
  await admin
    .from("asset_maintenance_plan")
    .delete()
    .in("id", createdPlanIds);
  createdPlanIds.length = 0;
});

async function seedPlan(tenantId: string, name: string) {
  const admin = createAdminTestClient();
  const { data, error } = await admin
    .from("asset_maintenance_plan")
    .insert({
      maintenance_plan_name: name,
      tenant_id: tenantId,
      metadata: { description: "Initial description" },
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("Failed to seed plan");
  createdPlanIds.push(data.id);
  return data.id;
}

describe("updatePlanAction", () => {
  test("01 - tenant updates own maintenance plan", async () => {
    const planId = await seedPlan(
      TENANT_ONE_ID,
      `Vitest Update Original ${crypto.randomUUID()}`,
    );
    const updatedName = `Vitest Update Revised ${crypto.randomUUID()}`;

    const result = await updatePlanAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: updatedName,
        metadata: {
          description: "Updated description",
          parts: "New cables",
          additionalInformation: "Check tire pressure",
        },
      },
      TENANT_ONE_ID,
      planId,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, data: updatedName });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("maintenance_plan_name, metadata")
      .eq("id", planId)
      .single();

    expect(row?.maintenance_plan_name).toBe(updatedName);
    expect(row?.metadata).toEqual({
      description: "Updated description",
      parts: "New cables",
      additionalInformation: "Check tire pressure",
    });
  });

  test("02 - returns error for non-existent plan ID", async () => {
    const result = await updatePlanAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: "Should Not Exist",
        metadata: { description: "No matching row" },
      },
      TENANT_ONE_ID,
      UNKNOWN_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });

  test("03 - cannot update plan with wrong tenant ID", async () => {
    const originalName = `Vitest Wrong Tenant ${crypto.randomUUID()}`;
    const planId = await seedPlan(TENANT_ONE_ID, originalName);

    const result = await updatePlanAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: "Attempted Overwrite",
        metadata: { description: "Should not apply" },
      },
      TENANT_TWO_ID,
      planId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("maintenance_plan_name")
      .eq("id", planId)
      .single();

    expect(row?.maintenance_plan_name).toBe(originalName);
  });

  test("04 - hub user cannot update a tenant maintenance plan", async () => {
    const originalName = `Vitest Hub Denied ${crypto.randomUUID()}`;
    const planId = await seedPlan(TENANT_ONE_ID, originalName);

    const result = await updatePlanAction(
      await signedInClient(HUB_USER_EMAIL),
      {
        name: "Hub Overwrite Attempt",
        metadata: { description: "Should be denied by RLS" },
      },
      TENANT_ONE_ID,
      planId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("maintenance_plan_name")
      .eq("id", planId)
      .single();

    expect(row?.maintenance_plan_name).toBe(originalName);
  });
});
