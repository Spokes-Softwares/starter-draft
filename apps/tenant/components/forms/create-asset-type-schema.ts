import * as z from "zod";

export const assetTypeMetadataSchema = z.object({
  description: z
    .string()
    .min(1, "Please provide a description of the asset type"),
  additionalInformation: z.string().optional(),
});

export const newAssetTypeFormSchema = z.object({
  name: z.string().min(1, "Please provide a name"),
  metadata: assetTypeMetadataSchema,
});

export type AssetTypeMetadataSchema = z.infer<typeof assetTypeMetadataSchema>;

export type NewAssetTypeFormSchema = z.infer<typeof newAssetTypeFormSchema>;
