import * as z from "zod";

export const STATUS_COLOURS = {
  slate: {
    label: "Slate",
    dot: "bg-slate-500",
    badge:
      "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
  },
  red: {
    label: "Red",
    dot: "bg-red-500",
    badge: "bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30",
  },
  orange: {
    label: "Orange",
    dot: "bg-orange-500",
    badge:
      "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30",
  },
  amber: {
    label: "Amber",
    dot: "bg-amber-500",
    badge:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
  green: {
    label: "Green",
    dot: "bg-green-500",
    badge:
      "bg-green-500/15 text-green-700 dark:text-green-300 border-green-500/30",
  },
  teal: {
    label: "Teal",
    dot: "bg-teal-500",
    badge: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
  },
  blue: {
    label: "Blue",
    dot: "bg-blue-500",
    badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
  },
  purple: {
    label: "Purple",
    dot: "bg-purple-500",
    badge:
      "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
  },
} as const;

//A list of 'or' strings from the STATUS_COLOURS list above
export type StatusColourKey = keyof typeof STATUS_COLOURS;

export const statusColourKeys = Object.keys(STATUS_COLOURS) as [
  StatusColourKey,
  ...StatusColourKey[],
];

export const statusTypeMetadataSchema = z.object({
  description: z.string().min(1, "Please provide a description of the status"),
  additionalInformation: z.string().optional(),
  colour: z.enum(statusColourKeys).optional(),
});

export const newStatusTypeFormSchema = z.object({
  name: z.string().min(1, "Please provide a name"),
  metadata: statusTypeMetadataSchema,
});

export type StatusTypeMetadataSchema = z.infer<typeof statusTypeMetadataSchema>;

export type NewStatusTypeFormSchema = z.infer<typeof newStatusTypeFormSchema>;
