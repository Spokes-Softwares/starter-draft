"use client";

import * as z from "zod";
import Papa from "papaparse";
import { Card, CardContent } from "@repo/ui/components/shadcn-ui/card";
import { FieldError } from "@repo/ui/components/shadcn-ui/field";
import { cn } from "@repo/ui/lib/utils";
import {
  AssetServiceStatusList,
  AssetType,
  TenantHub,
} from "@repo/db/queries/get-actions/types";
import { useState } from "react";
import {
  assetCsvFileSchema,
  AssetCsvRow,
  createAssetCsvRowSchema,
  REQUIRED_HEADERS,
} from "./onboard-asset-schema";
import FileUploadArea from "../tenant-asset-upload/file-upload-area";
import PreviewAndSubmitDialog from "../tenant-asset-upload/preview-and-submit-dialog";
import { Alert, AlertTitle } from "@repo/ui/components/shadcn-ui/alert";
import { detectDuplicateAssetReferences } from "../tenant-asset-upload/detect-duplicate-asset-references";

type OnboardAssetFormProps = {
  className?: string;
  tenantHubList: TenantHub[];
  assetTypeList: AssetType[];
  serviceStatusList: AssetServiceStatusList[];
};

export default function OnboardAssetForm({
  className,
  tenantHubList,
  assetTypeList,
  serviceStatusList,
}: OnboardAssetFormProps): React.ReactElement {
  const [fileError, setFileError] = useState<string | null>(null);
  const [rows, setRows] = useState<AssetCsvRow[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [success, isSuccess] = useState<boolean>(false);

  const rowSchema = createAssetCsvRowSchema(
    assetTypeList.map((type) => type.asset_type.toLowerCase()),
    serviceStatusList.map((status) => status.service_name.toLowerCase()),
  );

  function clearFile(): void {
    setFileError(null);
    setRows([]);
    setFileName(null);
  }

  function processFile(file: File) {
    setFileError(null);
    setRows([]);
    setFileName(null);

    const parseFile = assetCsvFileSchema.safeParse(file);
    if (!parseFile.success) {
      setFileError(parseFile.error.issues[0]?.message ?? "Invalid file input");
      return;
    }

    Papa.parse<Record<string, unknown>>(parseFile.data, {
      header: true,
      comments:"//",
      skipEmptyLines: "greedy",
      complete: (results) => {
        const requiredHeaders = REQUIRED_HEADERS;
        const headers = results.meta.fields ?? [];
        const missing = requiredHeaders.filter(
          (header) => !headers.includes(header),
        );
        if (missing.length > 0) {
          setFileError(`Missing required columns: ${missing.join(", ")}`);
          return;
        }
        const rowsResult = z
          .array(rowSchema)
          .min(1, "CSV contains no rows")
          .safeParse(results.data);
        if (!rowsResult.success) {
          const firstIssue = rowsResult.error.issues[0];
          const rowIndex =
            typeof firstIssue?.path[0] === "number"
              ? `Row ${firstIssue.path[0] + 2}: `
              : "";
          setFileError(
            `${rowIndex}${firstIssue?.message ?? "Invalid CSV data"}`,
          );
          return;
        }
        const duplicateError = detectDuplicateAssetReferences(rowsResult.data);
        if (duplicateError) {
          setFileError(duplicateError);
          return;
        }
        setRows(rowsResult.data);
        isSuccess(false);
        setFileName(file.name);
      },
      error: (err) => {
        setFileError(`Failed to parse CSV: ${err.message}`);
      },
    });
  }

  return (
    <Card className={cn("h-full min-h-0", className)}>
      <CardContent className="m-auto flex flex-col gap-4 items-center">
        {rows.length > 0 && !fileError && (
          <PreviewAndSubmitDialog
            tenantHubList={tenantHubList}
            rows={rows}
            fileName={fileName}
            processFile={processFile}
            clearFile={clearFile}
            isSuccess={isSuccess}
          />
        )}
        <FileUploadArea processFile={processFile} />
        {success && (
          <Alert variant="default" className="bg-primary/40">
            <AlertTitle>Upload Successful!</AlertTitle>
          </Alert>
        )}
        <FieldError>{fileError}</FieldError>
      </CardContent>
    </Card>
  );
}
