"use client";

import { deleteAssetTypeHandler } from "@/actions/delete-asset-type";
import { TenantAssetType } from "@repo/db/queries/get-actions/list-asset-types-for-tenant";
import AssetDetailSection, {
  AssetDetailCopy,
} from "@repo/ui/components/asset-details-sections/asset-detail-section";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { EllipsisVertical } from "lucide-react";
import CreateAssetTypeForm from "../forms/create-asset-type-form";
import { assetTypeMetadataSchema } from "../forms/create-asset-type-schema";

const assetTypeCopy: AssetDetailCopy = {
  create: {
    title: "Create a new asset type",
    description:
      "Use this space to create a new asset type which will be available across all of your hubs.",
  },
  edit: {
    title: "Edit asset type",
    description: "Update the details of this asset type for all of your hubs.",
  },
  remove: {
    title: "Are you sure you want to delete this asset type?",
    description:
      "This is irreversible, once it is deleted you will not be able to get it back. Asset types currently assigned to assets cannot be deleted.",
    fallbackError: "Unable to delete asset type",
  },
  menu: {
    label: "Manage Asset Type",
    edit: "Edit Asset Type",
    remove: "Delete Asset Type",
  },
};

function getAssetTypeMetadata(assetType: TenantAssetType) {
  return assetTypeMetadataSchema.safeParse(assetType.metadata).data;
}

export default function AssetTypesSection({
  assetTypes,
}: {
  assetTypes: TenantAssetType[];
}) {

  return (
    <AssetDetailSection
      heading="Your asset types"
      description={
        <>
          Click on an asset type below to check out the details. To edit or
          delete an asset type, click the
          <span>
            <EllipsisVertical size={14} />
          </span>
          icon.
        </>
      }
      items={assetTypes}
      emptyMessage="You have not created any asset types yet. Click Create New to add your first one."
      copy={assetTypeCopy}
      renderItemTitle={(assetType) => assetType.asset_type}
      getItemDescription={(assetType) =>
        getAssetTypeMetadata(assetType)?.description
      }
      getDetailRows={(assetType) => {
        const metadata = getAssetTypeMetadata(assetType);
        return [
          { title: "Description", data: metadata?.description || "None" },
          {
            title: "Additional Information",
            data: metadata?.additionalInformation || "None",
          },
        ];
      }}
      renderDetailHeader={(assetType) => (
        <Heading variant="h4">{assetType.asset_type}</Heading>
      )}
      renderForm={({ selectedItem, ...formState }) => (
        <CreateAssetTypeForm {...formState} resolvedAssetType={selectedItem} />
      )}
      onDelete={deleteAssetTypeHandler}
    />
  );
}
