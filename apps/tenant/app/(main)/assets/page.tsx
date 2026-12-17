import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import { listAssetsForTenant } from "@repo/db/queries/get-actions/list-tenant-assets";
import { createSupabaseServerClient } from "@repo/db/server";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import signOutAction from "@repo/db/actions/sign-out-action";
import AssetsOverview from "@/components/asset-overviews/assets-overview";
import { AssetsEmptyState } from "@/components/asset-overviews/assets-empty-state";
import { listHubsForTenant } from "@repo/db/queries/get-actions/list-hubs-for-tenant";
import { fetchAssetServiceStatusList } from "@repo/db/queries/get-actions/get-asset-service-status-by-tenantId";
import { listTenantAssetTypes } from "@repo/db/queries/get-actions/list-tenant-asset-types";
import { listTenantAssetStatusTrend } from "@repo/db/queries/get-actions/list-tenant-asset-status-trend";
import {
  ASSET_OVERVIEW_RANGES,
  parseAssetOverviewFilters,
} from "@/components/asset-overviews/asset-overview-params";

type AssetPageSearchParams = {
  hub?: string;
  status?: string;
  type?: string;
  range?: string;
};

export default async function AssetPageOverview({
  searchParams,
}: {
  searchParams: Promise<AssetPageSearchParams>;
}): Promise<React.ReactElement> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;
  if (!tenantId) {
    await signOutAction();
    throw new Error("No tenant id");
  }

  const params = await searchParams;

  const [tenantAssets, hubs, statuses, assetTypes] = await Promise.all([
    listAssetsForTenant(client, tenantId),
    listHubsForTenant(client, tenantId),
    fetchAssetServiceStatusList(client, tenantId),
    listTenantAssetTypes(client, tenantId),
  ]);

  const filters = parseAssetOverviewFilters({
    hub: params.hub,
    status: params.status,
    type: params.type,
    range: params.range,
    hubIds: new Set(hubs.map((hub) => hub.id)),
    statusIds: new Set(statuses.map((status) => status.id)),
    assetTypeIds: new Set(assetTypes.map((assetType) => assetType.id)),
  });

  const rangeConfig = ASSET_OVERVIEW_RANGES[filters.range];
  const trendPoints =
    tenantAssets.length === 0
      ? []
      : await listTenantAssetStatusTrend(
          client,
          tenantId,
          rangeConfig.bucket,
          rangeConfig.points,
          {
            hubId: filters.hubId ?? undefined,
            assetTypeId: filters.assetTypeId ?? undefined,
          },
        );

  return (
    <PageShell>
      <PageHeader
        title="Asset Overviews"
        description="Here you can view a brief overview of your assets."
      />
      {tenantAssets.length === 0 ? (
        <AssetsEmptyState />
      ) : (
        <AssetsOverview
          assets={tenantAssets}
          hubs={hubs}
          statuses={statuses}
          assetTypes={assetTypes}
          trendPoints={trendPoints}
          filters={filters}
        />
      )}
    </PageShell>
  );
}
