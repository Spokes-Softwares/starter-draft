import type { Json, Tables } from "../../types";

export type DashboardStats = {
  numberOfAssets: number;
  numberOfTenants: number;
  numberOfHubs: number;
};

export type Tenant = Tables<"tenants">;

export type TenantHub = {
  id: string;
  display_name: string;
  tenant_id: string;
  created_at: string;
  assets: { count: number }[];
};

export type Hub = {
  id: string;
  display_name: string;
  tenant_id: string;
  created_at: string;
  tenants: {
    company_name: string;
    display_name: string | null;
  };
  assets: { count: number }[];
};

export type Asset = {
  created_at: string;
  reference_tag: string | null;
  asset_type: string;
  asset_type_name: string;
  hub_id: string;
  service_status: string;
  service_status_metadata: Json | null;
  id: string;
  tenant_hubs: {
    display_name: string;
    tenant_id: string;
  };
};

export type LatestMaintenanceRecord = {
  id: string;
  created_at: string;
  created_by: string;
  metadata: Json | null;
  parts: string[] | null;
  maintenance_plan: string;
  asset_maintenance_plan: {
    maintenance_plan_name: string;
  };
};

export type AssetDetails = {
  id: string;
  created_at: string;
  service_status: string;
  reference_tag: string;
  hub_id: string;
  asset_types: {
    asset_type: string;
  };
  latest_maintenance_record: LatestMaintenanceRecord | null;
};
export type AssetServiceStatus = {
  id: string;
};

export type AssetServiceStatusList = Tables<"asset_service_status">;

export type AssetType = {
  id: string;
  asset_type: string;
};
