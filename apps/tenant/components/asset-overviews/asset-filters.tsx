"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/ui/components/shadcn-ui/select";
import { Label } from "@repo/ui/components/shadcn-ui/label";
import type {
  AssetServiceStatusList,
  AssetType,
  TenantHub,
} from "@repo/db/queries/get-actions/types";
import { usePathname, useRouter } from "next/navigation";
import {
  ASSET_OVERVIEW_RANGES,
  buildAssetOverviewSearchParams,
  type AssetOverviewFilters,
  type AssetOverviewRangeKey,
} from "./asset-overview-params";
import Link from "next/link";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import { CrossIcon, XIcon } from "lucide-react";

type AssetFiltersProps = {
  hubs: TenantHub[];
  statuses: AssetServiceStatusList[];
  assetTypes: AssetType[];
  filters: AssetOverviewFilters;
};

export default function AssetFilters({
  hubs,
  statuses,
  assetTypes,
  filters,
}: AssetFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();

  const hubItems = [
    { value: "all", label: "All hubs" },
    ...hubs.map((hub) => ({ value: hub.id, label: hub.display_name })),
  ];
  const statusItems = [
    { value: "all", label: "All statuses" },
    ...statuses.map((status) => ({
      value: status.id,
      label: status.service_name,
    })),
  ];
  const typeItems = [
    { value: "all", label: "All types" },
    ...assetTypes.map((assetType) => ({
      value: assetType.id,
      label: assetType.asset_type,
    })),
  ];
  const rangeItems = (
    Object.entries(ASSET_OVERVIEW_RANGES) as [
      AssetOverviewRangeKey,
      (typeof ASSET_OVERVIEW_RANGES)[AssetOverviewRangeKey],
    ][]
  ).map(([key, range]) => ({ value: key, label: range.label }));

  function updateFilters(next: Partial<AssetOverviewFilters>) {
    const query = buildAssetOverviewSearchParams({
      ...filters,
      ...next,
    });
    router.replace(`${pathname}${query}`);
  }

  return (
    <section className="grid gap-4 grid-cols-5 items-end">
      <div className="grid gap-2">
        <Label htmlFor="asset-overview-hub">Hub</Label>
        <Select
          items={hubItems}
          value={filters.hubId ?? "all"}
          onValueChange={(value) =>
            updateFilters({
              hubId: value === "all" || value == null ? null : value,
            })
          }
        >
          <SelectTrigger id="asset-overview-hub" className="w-full min-w-48">
            <SelectValue placeholder="All hubs" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} side="bottom">
            {hubItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="asset-overview-status">Status</Label>
        <Select
          items={statusItems}
          value={filters.statusId ?? "all"}
          onValueChange={(value) =>
            updateFilters({
              statusId: value === "all" || value == null ? null : value,
            })
          }
        >
          <SelectTrigger id="asset-overview-status" className="w-full min-w-48">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} side="bottom">
            {statusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="asset-overview-type">Type</Label>
        <Select
          items={typeItems}
          value={filters.assetTypeId ?? "all"}
          onValueChange={(value) =>
            updateFilters({
              assetTypeId: value === "all" || value == null ? null : value,
            })
          }
        >
          <SelectTrigger id="asset-overview-type" className="w-full min-w-48">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} side="bottom">
            {typeItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="asset-overview-range">Trend range</Label>
        <Select
          items={rangeItems}
          value={filters.range}
          onValueChange={(value) => {
            if (value == null || !(value in ASSET_OVERVIEW_RANGES)) return;
            updateFilters({ range: value as AssetOverviewRangeKey });
          }}
        >
          <SelectTrigger id="asset-overview-range" className="w-full min-w-48">
            <SelectValue placeholder="Last 30 days" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} side="bottom">
            {rangeItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="ml-auto">
        <Button
          variant="outline"
          nativeButton={false}
          disabled={
            !filters.hubId &&
            !filters.statusId &&
            !filters.assetTypeId
          }
          render={<Link href="/assets" />}
        >
          <XIcon />
          Clear Filters
        </Button>
      </div>
    </section>
  );
}
