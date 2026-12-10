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
import { deleteMaintenancePlanAction } from "./delete-maintenance-plan";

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
      metadata: { description: "Temporary plan for delete test" },
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("Failed to seed plan");
  createdPlanIds.push(data.id);
  return data.id;
}

describe("deleteMaintenancePlanAction", () => {
  test("01 - tenant deletes own maintenance plan", async () => {
    const planId = await seedPlan(
      TENANT_ONE_ID,
      `Vitest Delete Own ${crypto.randomUUID()}`,
    );

    const result = await deleteMaintenancePlanAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_ONE_ID,
      planId,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("id")
      .eq("id", planId)
      .maybeSingle();

    expect(row).toBeNull();
  });

  test("02 - cannot delete plan with mismatched tenant ID", async () => {
    const planId = await seedPlan(
      TENANT_ONE_ID,
      `Vitest Delete Wrong Tenant ${crypto.randomUUID()}`,
    );

    const result = await deleteMaintenancePlanAction(
      await signedInClient(TENANT_EMAIL),
      TENANT_TWO_ID,
      planId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("id")
      .eq("id", planId)
      .maybeSingle();

    expect(row?.id).toBe(planId);
  });

  test("03 - hub user cannot delete a tenant maintenance plan", async () => {
    const planId = await seedPlan(
      TENANT_ONE_ID,
      `Vitest Delete Hub Denied ${crypto.randomUUID()}`,
    );

    const result = await deleteMaintenancePlanAction(
      await signedInClient(HUB_USER_EMAIL),
      TENANT_ONE_ID,
      planId,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("id")
      .eq("id", planId)
      .maybeSingle();

    expect(row?.id).toBe(planId);
  });
});
