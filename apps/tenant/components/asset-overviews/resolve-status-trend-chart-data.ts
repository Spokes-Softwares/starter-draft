import type {
  AssetStatusTrendBucket,
  AssetStatusTrendPoint,
} from "@repo/db/queries/get-actions/list-tenant-asset-status-trend";
import type { ChartConfig } from "@repo/ui/components/shadcn-ui/chart";
import type { LineChartData } from "@repo/ui/components/charts/types";
import { format, parseISO } from "date-fns";

export function resolveStatusTrendChartData(
  trendPoints: AssetStatusTrendPoint[],
  bucket: AssetStatusTrendBucket,
  statusIdFilter: string | null,
) {
  if (statusIdFilter) {
    return resolveHubSeries(trendPoints, bucket, statusIdFilter);
  }

  return resolveStatusSeries(trendPoints, bucket);
}

function resolveStatusSeries(
  trendPoints: AssetStatusTrendPoint[],
  bucket: AssetStatusTrendBucket,
) {
  const statuses = new Map<string, string>();
  const countsByBucketStatus = new Map<string, number>();

  for (const point of trendPoints) {
    statuses.set(point.status_id, point.service_name);
    const key = `${point.bucket}:${point.status_id}`;
    countsByBucketStatus.set(
      key,
      (countsByBucketStatus.get(key) ?? 0) + point.asset_count,
    );
  }

  const chartDataToBuild = {
    series: statuses,
    buckets: [...new Set(trendPoints.map((point) => point.bucket))].sort(),
    countsByBucketSeries: countsByBucketStatus,
    bucket,
  };

  const statusSeries = buildChartData(chartDataToBuild);

  return statusSeries;
}

function resolveHubSeries(
  trendPoints: AssetStatusTrendPoint[],
  bucket: AssetStatusTrendBucket,
  statusIdFilter: string,
) {
  const points = trendPoints.filter(
    (point) => point.status_id === statusIdFilter,
  );

  const hubs = new Map<string, string>();
  const countsByBucketHub = new Map<string, number>();

  for (const point of points) {
    hubs.set(point.hub_id, point.hub_name);
    countsByBucketHub.set(`${point.bucket}:${point.hub_id}`, point.asset_count);
  }

  return buildChartData({
    series: hubs,
    buckets: [...new Set(points.map((point) => point.bucket))].sort(),
    countsByBucketSeries: countsByBucketHub,
    bucket,
  });
}

function buildChartData({
  series,
  buckets,
  countsByBucketSeries,
  bucket,
}: {
  series: Map<string, string>;
  buckets: string[];
  countsByBucketSeries: Map<string, number>;
  bucket: AssetStatusTrendBucket;
}) {
  const chartConfig = Object.fromEntries(
    [...series.entries()].map(([seriesId, label], index) => [
      seriesId,
      {
        label,
        color: `var(--chart-${(index % 5) + 1})`,
      },
    ]),
  ) satisfies ChartConfig;

  const chartData: LineChartData = buckets.map((bucketValue) => {
    const parsed = parseISO(bucketValue.slice(0, 10));
    const row: Record<string, string | number> = {
      bucket:
        bucket === "day" ? format(parsed, "d MMM") : format(parsed, "MMM"),
    };

    for (const seriesId of series.keys()) {
      row[seriesId] =
        countsByBucketSeries.get(`${bucketValue}:${seriesId}`) ?? 0;
    }

    return row;
  });

  return { chartConfig, chartData };
}
