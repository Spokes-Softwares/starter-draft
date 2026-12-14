import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess, NewStatusTypeFormValues } from "./types";

export async function updateStatusTypeAction(
  client: SupabaseClient<Database>,
  values: NewStatusTypeFormValues,
  tenant_id: string,
  statusId: string,
): Promise<ActionResultSuccess> {
  const metadata = {
    description: values.metadata.description,
    additionalInformation: values.metadata.additionalInformation,
    colour: values.metadata.colour,
  };

  const { data: status, error: statusTableError } = await client
    .from("asset_service_status")
    .update({
      service_name: values.name,
      metadata,
    })
    .eq("id", statusId)
    .eq("tenant_id", tenant_id)
    .select("service_name")
    .single();

  if (!status || statusTableError) {
    if (statusTableError?.code === "23505") {
      return {
        error: "A status with this name already exists.",
      };
    }

    return {
      error: statusTableError?.message ?? "Unable to update status type",
    };
  }

  return {
    data: { success: true, returnData: status.service_name },
  };
}
