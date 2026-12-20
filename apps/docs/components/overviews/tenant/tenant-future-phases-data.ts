import { tileProps } from "../overview-tile";

export const futurePhasesData = [
  {
    title: "Improved communication",
    data: [
      "Live chat using Supabase Live chat feature",
      "Improved stock management",
    ],
    key: crypto.randomUUID(),
  },
  {
    title: "Reports",
    data: [
      "Using CRON for timed monthly, weekely etc reports",
      "Adjustable by clients",
      "Inngest for creation in the background",
    ],
    key: crypto.randomUUID(),
  },
  {
    title: "Ordering parts",
    data: [
      "Merging with 3rd party resources for part ordering + invoices",
      "Stripe or equivalent",
      "Report creation for parts + stock",
    ],
    key: crypto.randomUUID(),
  },
  {
    title: "Parts and Fitting",
    data: ["Tutorials on part fittings"],
    key: crypto.randomUUID(),
  },
  {
    title: "Stock Management",
    data: [
      "Either create or create a stock management platform",
      "Integrate platform",
      "Develop platform",
    ],
    key: crypto.randomUUID(),
  },
  {
    title: "AI Integration",
    data: ["Using AI to help with questions for parts and tutorials"],
    key: crypto.randomUUID(),
  },
] satisfies tileProps[];
