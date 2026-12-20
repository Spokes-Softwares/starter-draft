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
import { newMaintenancePlanAction } from "./create-new-plan-action";

const createdPlanNames: string[] = [];

afterEach(async () => {
  if (createdPlanNames.length === 0) return;
  const admin = createAdminTestClient();
  await admin
    .from("asset_maintenance_plan")
    .delete()
    .in("maintenance_plan_name", createdPlanNames);
  createdPlanNames.length = 0;
});

describe("newMaintenancePlanAction", () => {
  test("01 - tenant creates a maintenance plan for own tenant", async () => {
    const planName = `Vitest Plan ${crypto.randomUUID()}`;
    createdPlanNames.push(planName);

    const result = await newMaintenancePlanAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: planName,
        metadata: {
          description: "Inspect brakes and drivetrain",
          parts: "Brake pads, chain",
          additionalInformation: "Torque bolts to spec",
        },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, returnData: planName });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("maintenance_plan_name, tenant_id, metadata")
      .eq("maintenance_plan_name", planName)
      .single();

    expect(row?.maintenance_plan_name).toBe(planName);
    expect(row?.tenant_id).toBe(TENANT_ONE_ID);
    expect(row?.metadata).toEqual({
      description: "Inspect brakes and drivetrain",
      parts: "Brake pads, chain",
      additionalInformation: "Torque bolts to spec",
    });
  });

  test("02 - tenant creates a maintenance plan with optional metadata omitted", async () => {
    const planName = `Vitest Minimal Plan ${crypto.randomUUID()}`;
    createdPlanNames.push(planName);

    const result = await newMaintenancePlanAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: planName,
        metadata: {
          description: "Basic safety check",
        },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, returnData: planName });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("maintenance_plan_name, metadata")
      .eq("maintenance_plan_name", planName)
      .single();

    expect(row?.maintenance_plan_name).toBe(planName);
    expect(row?.metadata).toEqual({
      description: "Basic safety check",
    });
  });

  test("03 - tenant cannot create a maintenance plan for another tenant", async () => {
    const planName = `Vitest Cross Tenant ${crypto.randomUUID()}`;
    createdPlanNames.push(planName);

    const result = await newMaintenancePlanAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: planName,
        metadata: {
          description: "Should be denied by RLS",
        },
      },
      TENANT_TWO_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("id")
      .eq("maintenance_plan_name", planName)
      .maybeSingle();

    expect(row).toBeNull();
  });

  test("04 - hub user cannot create a maintenance plan", async () => {
    const planName = `Vitest Hub User ${crypto.randomUUID()}`;
    createdPlanNames.push(planName);

    const result = await newMaintenancePlanAction(
      await signedInClient(HUB_USER_EMAIL),
      {
        name: planName,
        metadata: {
          description: "Should be denied by RLS",
        },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_maintenance_plan")
      .select("id")
      .eq("maintenance_plan_name", planName)
      .maybeSingle();

    expect(row).toBeNull();
  });
});
