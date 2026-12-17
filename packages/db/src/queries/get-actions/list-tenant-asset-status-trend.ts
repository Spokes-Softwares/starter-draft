import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../types";

export type AssetStatusTrendBucket = "day" | "month";

export type AssetStatusTrendPoint = {
  bucket: string;
  hub_id: string;
  hub_name: string;
  status_id: string;
  service_name: string;
  asset_count: number;
};

export async function listTenantAssetStatusTrend(
  client: SupabaseClient<Database>,
  tenantId: string,
  bucket: AssetStatusTrendBucket,
  points: number,
  filters?: {
    hubId?: string;
    assetTypeId?: string;
  },
): Promise<AssetStatusTrendPoint[]> {
  const { data } = await client
    .rpc("tenant_asset_status_trend", {
      p_tenant_id: tenantId,
      p_bucket: bucket,
      p_points: points,
      p_hub_id: filters?.hubId,
      p_asset_type: filters?.assetTypeId,
    })
    .throwOnError();

    if(!data) return []

    const returnData = data.map((row)=>({
      bucket: row.bucket,
      hub_id: row.hub_id,
      hub_name: row.hub_name,
      status_id: row.status_id,
      service_name: row.service_name,
      asset_count: row.asset_count,
    }))

  return returnData
}
