"use client";

import type { Asset } from "@repo/db/queries/get-actions/types";
import DataTable from "@repo/ui/components/data-table/table";
import { columns } from "./columns";

export default function AssetOverviewTable({ data }: { data: Asset[] }) {
  const tableFilter = {
    columnId: "reference_tag",
    placeholder: "Filter assets",
  };

  return <DataTable data={data} columns={columns} filter={tableFilter} />;
}
