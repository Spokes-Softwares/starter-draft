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
import { createStatusTypeAction } from "./create-status-type-action";

const createdStatusNames: string[] = [];

afterEach(async () => {
  if (createdStatusNames.length === 0) return;
  const admin = createAdminTestClient();
  await admin
    .from("asset_service_status")
    .delete()
    .in("service_name", createdStatusNames);
  createdStatusNames.length = 0;
});

describe("createStatusTypeAction", () => {
  test("01 - tenant creates a status type for own tenant", async () => {
    const statusName = `Vitest Status ${crypto.randomUUID()}`;
    createdStatusNames.push(statusName);

    const result = await createStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: statusName,
        metadata: {
          description: "Asset is awaiting replacement parts",
          additionalInformation: "Notify procurement when assigned",
        },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeUndefined();
    expect(result.data).toEqual({ success: true, returnData: statusName });

    const admin = createAdminTestClient();
    const { data: row } = await admin
      .from("asset_service_status")
      .select("service_name, tenant_id, metadata")
      .eq("service_name", statusName)
      .single();

    expect(row?.service_name).toBe(statusName);
    expect(row?.tenant_id).toBe(TENANT_ONE_ID);
    expect(row?.metadata).toEqual({
      description: "Asset is awaiting replacement parts",
      additionalInformation: "Notify procurement when assigned",
    });
  });

  test("02 - duplicate status name for same tenant returns friendly error", async () => {
    const statusName = `Vitest Duplicate Status ${crypto.randomUUID()}`;
    createdStatusNames.push(statusName);
    const client = await signedInClient(TENANT_EMAIL);

    const first = await createStatusTypeAction(
      client,
      {
        name: statusName,
        metadata: { description: "First status" },
      },
      TENANT_ONE_ID,
    );
    expect(first.error).toBeUndefined();

    const second = await createStatusTypeAction(
      client,
      {
        name: statusName,
        metadata: { description: "Duplicate status" },
      },
      TENANT_ONE_ID,
    );
    expect(second.error).toBe("A status with this name already exists.");
    expect(second.data).toBeUndefined();
  });

  test("03 - tenant cannot create a status type for another tenant", async () => {
    const statusName = `Vitest Cross Tenant ${crypto.randomUUID()}`;
    createdStatusNames.push(statusName);

    const result = await createStatusTypeAction(
      await signedInClient(TENANT_EMAIL),
      {
        name: statusName,
        metadata: { description: "Should be denied by RLS" },
      },
      TENANT_TWO_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });

  test("04 - hub user cannot create a status type", async () => {
    const statusName = `Vitest Hub User ${crypto.randomUUID()}`;
    createdStatusNames.push(statusName);

    const result = await createStatusTypeAction(
      await signedInClient(HUB_USER_EMAIL),
      {
        name: statusName,
        metadata: { description: "Should be denied by RLS" },
      },
      TENANT_ONE_ID,
    );

    expect(result.error).toBeTruthy();
    expect(result.data).toBeUndefined();
  });
});
