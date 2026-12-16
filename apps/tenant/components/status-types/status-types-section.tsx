"use client";

import { deleteStatusTypeHandler } from "@/actions/delete-status-type";
import { AssetServiceStatusList } from "@repo/db/queries/get-actions/types";
import AssetDetailSection, {
  AssetDetailCopy,
} from "@repo/ui/components/asset-details-sections/asset-detail-section";
import { Badge } from "@repo/ui/components/shadcn-ui/badge";
import { cn } from "@repo/ui/lib/utils";
import { EllipsisVertical } from "lucide-react";
import CreateStatusTypeForm from "../forms/create-status-type-form";
import {
  STATUS_COLOURS,
  statusTypeMetadataSchema,
} from "../forms/create-status-type-schema";

const statusTypeCopy: AssetDetailCopy = {
  create: {
    title: "Create a new status type",
    description:
      "Use this space to create a new asset status type which will be available across all of your hubs.",
  },
  edit: {
    title: "Edit status type",
    description: "Update the details of this status type for all of your hubs.",
  },
  remove: {
    title: "Are you sure you want to delete this status type?",
    description:
      "This is irreversible, once it is deleted you will not be able to get it back. Statuses currently assigned to assets cannot be deleted.",
    fallbackError: "Unable to delete status type",
  },
  menu: {
    label: "Manage Status",
    edit: "Edit Status",
    remove: "Delete Status",
  },
};

function getStatusMetadata(status: AssetServiceStatusList) {
  return statusTypeMetadataSchema.safeParse(status.metadata).data;
}

function getStatusColour(status: AssetServiceStatusList) {
  return STATUS_COLOURS[getStatusMetadata(status)?.colour ?? "slate"];
}

export default function StatusTypesSection({
  statusTypes,
}: {
  statusTypes: AssetServiceStatusList[];
}) {
  return (
    <AssetDetailSection
      heading="Your status types"
      description={
        <>
          Click on a status below to check out the details. To edit or delete a
          status, click the
          <span>
            <EllipsisVertical size={14} />
          </span>
          icon.
        </>
      }
      items={statusTypes}
      emptyMessage="You have not created any status types yet. Click Create New to add your first one."
      copy={statusTypeCopy}
      renderItemTitle={(status) => (
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "size-2.5 rounded-full shrink-0",
              getStatusColour(status).dot,
            )}
          />
          <span className="capitalize">{status.service_name}</span>
        </span>
      )}
      getItemDescription={(status) => getStatusMetadata(status)?.description}
      getDetailRows={(status) => {
        const metadata = getStatusMetadata(status);
        return [
          { title: "Description", data: metadata?.description || "None" },
          {
            title: "Additional Information",
            data: metadata?.additionalInformation || "None",
          },
        ];
      }}
      renderDetailHeader={(status) => {
        const colour = getStatusColour(status);
        return (
          <Badge
            variant="outline"
            className={cn("gap-1.5 capitalize", colour.badge)}
          >
            <span className={cn("size-2 rounded-full", colour.dot)} />
            {status.service_name}
          </Badge>
        );
      }}
      renderForm={({ selectedItem, ...formState }) => (
        <CreateStatusTypeForm {...formState} resolvedStatus={selectedItem} />
      )}
      onDelete={deleteStatusTypeHandler}
    />
  );
}
