import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess, NewStatusTypeFormValues } from "./types";

export async function createStatusTypeAction(
  client: SupabaseClient<Database>,
  values: NewStatusTypeFormValues,
  tenant_id: string,
): Promise<ActionResultSuccess> {
  const metadata = {
    description: values.metadata.description,
    additionalInformation: values.metadata.additionalInformation,
    colour: values.metadata.colour,
  };

  const { data: status, error: statusTableError } = await client
    .from("asset_service_status")
    .insert({
      service_name: values.name,
      tenant_id,
      metadata,
    })
    .select("service_name")
    .single();

  /* 23505 is a postgres error that a duplicate key violates unique constraint.
   I.e. One already exists */

  if (statusTableError || !status) {
    if (statusTableError?.code === "23505") {
      return {
        error: "A status with this name already exists.",
      };
    }

    return {
      error: statusTableError?.message ?? "Unable to create status type",
    };
  }

  return { data: { success: true, returnData: status.service_name } };
}
