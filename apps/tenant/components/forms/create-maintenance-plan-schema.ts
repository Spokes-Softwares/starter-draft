import * as z from "zod";

export const maintenancePlanMetadataSchema = z.object({
  description: z.string().min(1, "Please provide a description of the plan"),
  parts: z.string().optional(),
  additionalInformation: z.string().optional(),
});

export const newMaintenanceFormSchema = z.object({
  name: z.string().min(1, "Please provide a name"),
  metadata: maintenancePlanMetadataSchema,
});

export type MaintenancePlanMetadataSchema = z.infer<
  typeof maintenancePlanMetadataSchema
>;

export type NewMaintenanceFormSchema = z.infer<typeof newMaintenanceFormSchema>;
