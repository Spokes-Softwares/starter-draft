import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@repo/ui/components/shadcn-ui/dialog";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { Dispatch, SetStateAction, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { HubCombobox } from "./select-hub-combobox";
import { TenantHub } from "@repo/db/queries/get-actions/types";
import { Upload } from "lucide-react";
import {
  AssetCsvRow,
  uploadAssetFormSchema,
  UploadAssetFormSchema,
} from "../forms/onboard-asset-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import AssetUploadPreviewTable from "./asset-upload-preview-table";
import { Badge } from "@repo/ui/components/shadcn-ui/badge";
import createNewAssetHandler from "@/actions/create-new-assets-handler";
import { ErrorType } from "@repo/db/actions/types";
import ErrorHandling from "@repo/ui/shared/error-alert/alert-error";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@repo/ui/components/shadcn-ui/alert";

type PreviewAndSubmitDialogProps = {
  tenantHubList: TenantHub[];
  rows: AssetCsvRow[];
  fileName: string | null;
  processFile: (file: File) => void;
  clearFile: () => void;
  isSuccess: Dispatch<SetStateAction<boolean>>;
};

export default function PreviewAndSubmitDialog({
  tenantHubList,
  rows,
  fileName,
  processFile,
  clearFile,
  isSuccess,
}: PreviewAndSubmitDialogProps): React.ReactElement {
    
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType>(null);
  const [duplicateTags, setDuplicateTags] = useState<string[] | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const { control, handleSubmit, reset, watch, getValues } =
    useForm<UploadAssetFormSchema>({
      resolver: zodResolver(uploadAssetFormSchema),
      defaultValues: {
        hubId: "",
      },
    });

  const selectedHubId = watch("hubId");

  async function handleOnboardAssets(
    values: UploadAssetFormSchema,
    uploadRows: AssetCsvRow[],
    allowDuplicateReferences = false,
  ) {
    setIsUploading(true);
    setError(null);
    setDuplicateTags(null);

    const result = await createNewAssetHandler(values, uploadRows, {
      allowDuplicateReferences,
    });

    if (result.conflict?.kind === "duplicate_reference_tags") {
      setDuplicateTags(result.conflict.tags);
      setIsUploading(false);
      return;
    }

    if (result.error) {
      setError(result.error);
      setIsUploading(false);
      return;
    }

    isSuccess(true);
    setIsUploading(false);
    setIsOpen(false);
    clearFile();
    reset();
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="destructive"
            className="truncate flex items-center gap-6 w-full"
            onClick={() => setIsOpen(true)}
          >
            Preview & Submit <Badge className="p-2">{fileName} </Badge>
          </Button>
        }
      />
      <DialogContent
        showCloseButton={false}
        className="flex flex-col min-w-3/4 max-h-3/4 overflow-hidden"
      >
        <form
          onSubmit={handleSubmit((values) =>
            handleOnboardAssets(values, rows, false),
          )}
          className="flex flex-1 min-h-0 flex-col gap-4"
        >
          <DialogHeader>
            <Heading variant="h3">Preview & Submit</Heading>
          </DialogHeader>
          <Controller
            control={control}
            name="hubId"
            render={({ field }) => (
              <HubCombobox
                tenantHubList={tenantHubList}
                selectedHub={
                  tenantHubList.find((hub) => hub.id === field.value) ?? null
                }
                setSelectedHub={(hub) => {
                  field.onChange(hub?.id ?? "");
                  setDuplicateTags(null);
                  setError(null);
                }}
              />
            )}
          />

          <AssetUploadPreviewTable
            rows={rows}
            fileName={fileName}
            onChangeFile={processFile}
            className="min-h-0 flex-1 overflow-hidden"
          />
          {duplicateTags && (
            <Alert variant="destructive" className="bg-destructive/10">
              <AlertTitle>Duplicate reference tags on this hub</AlertTitle>
              <AlertDescription>
                These tags already exist: {duplicateTags.join(", ")}. You can
                cancel and edit the CSV, or continue and create assets with the
                same tags.
              </AlertDescription>
            </Alert>
          )}
          {error && !duplicateTags && (
            <ErrorHandling
              errorDescription={
                typeof error === "string"
                  ? error
                  : "There has been an error, please refresh and try again"
              }
            />
          )}
          <DialogFooter>
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => {
                    reset();
                    setDuplicateTags(null);
                    setError(null);
                    setIsOpen(false);
                  }}
                >
                  Cancel
                </Button>
              }
            />
            {duplicateTags ? (
              <Button
                type="button"
                variant="destructive"
                disabled={isUploading || !selectedHubId}
                onClick={() => handleOnboardAssets(getValues(), rows, true)}
              >
                <Upload />
                {isUploading ? "Uploading..." : "Override anyway"}
              </Button>
            ) : (
              <Button type="submit" disabled={!selectedHubId || isUploading}>
                <Upload />
                {isUploading ? "Uploading..." : "Upload"}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
