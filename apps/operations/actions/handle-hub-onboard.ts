"use server";

import { revalidatePath } from "next/cache";

import {
  hubOnboardSchema,
  type HubOnboardValues,
} from "@/components/forms/hub-onboard/schema";
import { createSupabaseServerClient } from "@repo/db/server";
import hubOnboardAction from "@repo/db/actions/hub-onboarding-action";
import { ActionResultSuccess } from "@repo/db/actions/types";

export default async function handleHubOnboard(
  values: HubOnboardValues,
): Promise<ActionResultSuccess> {
  const parsedValues = hubOnboardSchema.safeParse(values);

  if (!parsedValues.success) {
    return {
      error:
        parsedValues.error.issues[0]?.message ??
        "Invalid inputs received in the handler",
    };
  }

  const client = await createSupabaseServerClient();
  const result = await hubOnboardAction(client, parsedValues.data);

  if (result.data) {
    revalidatePath(`/tenants/${parsedValues.data.tenantId}`);
  }

  return result;
}
