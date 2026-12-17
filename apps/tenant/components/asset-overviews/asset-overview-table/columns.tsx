"use client";

import {
  STATUS_COLOURS,
  statusTypeMetadataSchema,
} from "@/components/forms/create-status-type-schema";
import type { Asset } from "@repo/db/queries/get-actions/types";
import { DataTableFeatures } from "@repo/ui/components/data-table/features";
import { Badge } from "@repo/ui/components/shadcn-ui/badge";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import { cn } from "@repo/ui/lib/utils";
import { createColumnHelper } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";

const columnHelper = createColumnHelper<DataTableFeatures, Asset>();

export const columns = columnHelper.columns([
  columnHelper.accessor("reference_tag", {
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Display name
          <ArrowUpDown />
        </Button>
      );
    },
  }),
  columnHelper.accessor((row) => row.tenant_hubs.display_name, {
    id: "hub",
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Hub
          <ArrowUpDown />
        </Button>
      );
    },
  }),
  columnHelper.accessor("asset_type_name", {
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Type
          <ArrowUpDown />
        </Button>
      );
    },
  }),
  columnHelper.accessor("service_status", {
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => {
      const status = row.original.service_status;
      const colourKey =
        statusTypeMetadataSchema.safeParse(
          row.original.service_status_metadata,
        ).data?.colour ?? "slate";
      const colour = STATUS_COLOURS[colourKey];

      return (
        <Badge
          variant="outline"
          className={cn("gap-1.5 capitalize rounded-sm", colour.badge)}
        >
          <span className={cn("size-2 rounded-full", colour.dot)} />
          {status}
        </Badge>
      );
    },
  }),
  columnHelper.accessor("created_at", {
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Date created
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ getValue }) =>
      new Date(getValue()).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
  }),
]);
