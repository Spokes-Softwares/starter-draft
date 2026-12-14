import * as z from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; //5mb
const ALLOWED_MIME_TYPES = [
  //MIME stands for Multipurpose Internet Mail Extentions, or media type
  "text/csv",
  "application/vnd.ms-excel", //Some windows applications can use this file type as a .csv
  "text/plain",
  "",
];
export const REQUIRED_HEADERS = [
  "reference_tag",
  "asset_type",
  "service_status",
];

//z.refine allows us to create our own rules.
export const assetCsvFileSchema = z
  .instanceof(File, { message: "Please select a file" })
  .refine((file) => file.size > 0, "File is empty")
  .refine((file) => file.size <= MAX_FILE_SIZE, "File must be 5MB or smaller")
  .refine(
    (file) => file.name.toLowerCase().endsWith(".csv"),
    "File must have a .csv extension",
  )
  .refine(
    (file) => ALLOWED_MIME_TYPES.includes(file.type),
    "Invalid file type. Please upload a .csv file",
  );

export const assetCsvRowSchema = z.object({
  reference_tag: z.string().trim().min(1, "Reference tag is required"),
  asset_type: z.string().trim().min(1, "Asset type is required"),
  service_status: z.string().trim().min(1, "Service status is required"),
});

export const uploadAssetFormSchema = z.object({
  hubId: z.string().min(1, "Please select a hub."),
});

export type UploadAssetFormSchema = z.infer<typeof uploadAssetFormSchema>;
export type AssetCsvFileSchema = z.infer<typeof assetCsvFileSchema>;
export type AssetCsvRow = z.infer<typeof assetCsvRowSchema>;

export function createAssetCsvRowSchema(
  allowedAssetTypes: string[],
  allowedServiceTypes: string[],
) {
  return z.object({
    reference_tag: z
      .string()
      .trim()
      .min(1, "Please provide a reference for the asset"),
    asset_type: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, "Asset type is required")
      .refine((value) => allowedAssetTypes.includes(value), {
        error: (issue) =>
          `There was an unknown asset type provided: "${issue.input}". Please select from the list of your asset types: ${allowedAssetTypes.join(", ")}`,
      }),
    service_status: z
      .string()
      .trim()
      .toLowerCase()
      .refine((value) => allowedServiceTypes.includes(value), {
        error: (issue) =>
          `There was an unknown service status provided: "${issue.input}". Please select from the list of your service status': ${allowedServiceTypes.join(", ")}`,
      }),
  });
}
