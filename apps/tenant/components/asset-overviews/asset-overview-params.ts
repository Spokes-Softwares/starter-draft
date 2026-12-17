import type {
  AssetStatusTrendBucket,
} from "@repo/db/queries/get-actions/list-tenant-asset-status-trend";

export const ASSET_OVERVIEW_RANGES = {
  "7d": { label: "Last 7 days", bucket: "day", points: 7 },
  "30d": { label: "Last 30 days", bucket: "day", points: 30 },
  "6m": { label: "Last 6 months", bucket: "month", points: 6 },
  "1y": { label: "Last 1 year", bucket: "month", points: 12 },
} as const satisfies Record<
  string,
  { label: string; bucket: AssetStatusTrendBucket; points: number }
>;

export type AssetOverviewRangeKey = keyof typeof ASSET_OVERVIEW_RANGES;

export const DEFAULT_ASSET_OVERVIEW_RANGE: AssetOverviewRangeKey = "30d";

export type AssetOverviewFilters = {
  hubId: string | null;
  statusId: string | null;
  assetTypeId: string | null;
  range: AssetOverviewRangeKey;
};

export function isAssetOverviewRangeKey(
  value: string | undefined | null,
): value is AssetOverviewRangeKey {
  return typeof value === "string" && value in ASSET_OVERVIEW_RANGES;
}

export function parseAssetOverviewFilters(input: {
  hub?: string;
  status?: string;
  type?: string;
  range?: string;
  hubIds: Set<string>;
  statusIds: Set<string>;
  assetTypeIds: Set<string>;
}): AssetOverviewFilters {
  const hubId =
    input.hub && input.hubIds.has(input.hub) ? input.hub : null;
  const statusId =
    input.status && input.statusIds.has(input.status) ? input.status : null;
  const assetTypeId =
    input.type && input.assetTypeIds.has(input.type) ? input.type : null;
  const range = isAssetOverviewRangeKey(input.range)
    ? input.range
    : DEFAULT_ASSET_OVERVIEW_RANGE;

  return { hubId, statusId, assetTypeId, range };
}

export function buildAssetOverviewSearchParams(
  filters: AssetOverviewFilters,
): string {
  const params = new URLSearchParams();

  if (filters.hubId) params.set("hub", filters.hubId);
  if (filters.statusId) params.set("status", filters.statusId);
  if (filters.assetTypeId) params.set("type", filters.assetTypeId);
  if (filters.range !== DEFAULT_ASSET_OVERVIEW_RANGE) {
    params.set("range", filters.range);
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}
