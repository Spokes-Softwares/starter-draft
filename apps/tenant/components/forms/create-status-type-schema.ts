import * as z from "zod";

export const statusTypeMetadataSchema = z.object({
  description: z.string().min(1, "Please provide a description of the status"),
  additionalInformation: z.string().optional(),
});

export const newStatusTypeFormSchema = z.object({
  name: z.string().min(1, "Please provide a name"),
  metadata: statusTypeMetadataSchema,
});

export type StatusTypeMetadataSchema = z.infer<typeof statusTypeMetadataSchema>;

export type NewStatusTypeFormSchema = z.infer<typeof newStatusTypeFormSchema>;
