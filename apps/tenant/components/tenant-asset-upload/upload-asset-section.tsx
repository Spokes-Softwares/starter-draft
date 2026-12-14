"use client";

import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { Download } from "lucide-react";
import OnboardAssetForm from "../forms/onboard-asset-form";
import {
  AssetServiceStatusList,
  AssetType,
  TenantHub,
} from "@repo/db/queries/get-actions/types";
import { createSupabaseClient } from "@repo/db/client";
import AvailableAssetTypes from "./available-asset-types";

type UploadAssetSectionProps = {
  assetTypeList: AssetType[];
  tenantHubList: TenantHub[];
  serviceStatusList: AssetServiceStatusList[];
};

async function handleDownloadFile() {
  const supabase = createSupabaseClient();
  const { data, error } = await supabase.storage
    .from("onboard-examples")
    .download("download-example.csv");
  if (error || !data) return;
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = "asset-onboarding-template.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function UploadAssetSection({
  assetTypeList,
  tenantHubList,
  serviceStatusList,
}: UploadAssetSectionProps): React.ReactElement {
  return (
    <Card className="max-h-150">
      <CardHeader className="shrink-0">
        <div className="flex items-center">
          <Heading variant="h3">Upload assets</Heading>
          <Button
            className="ml-auto"
            type="button"
            onClick={() => handleDownloadFile()}
          >
            <Download />
            CSV Template
          </Button>
        </div>
        <CardDescription>
          <div className="grid gap-2">
            <p>
              To be able to upload your assets, you will need to use the .csv
              template and adhere to the formatting. Click the template button
              to view the template.
            </p>
            <ul className="list-disc list-inside">
              <li>
                A unique asset tag is recommended to destinguish between
                different assets within the hub
              </li>
              <li>
                The type of asset. To view a list of your asset types, please
                see below
              </li>
              <li>Select a hub you would like to add the assets to</li>
              <li>Service status is required as the initial status</li>
            </ul>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="grid min-h-0 flex-1 grid-cols-2 gap-4">
        <AvailableAssetTypes assetTypeList={assetTypeList} />
        <OnboardAssetForm
          tenantHubList={tenantHubList}
          assetTypeList={assetTypeList}
          serviceStatusList={serviceStatusList}
        />
      </CardContent>
    </Card>
  );
}
