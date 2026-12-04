import { tileProps } from "../overview-tile";

export const tenantOverviewData = [
  {
    title: "Hub Management",
    data: [
      "Create and manage new hubs",
      "Handle user and admin sign up",
      "View details on hub locations live",
    ],
    key: crypto.randomUUID(),
  },
  {
    title: "Asset Management",
    data: ["Bulk or single onboard assets", "Check status' of assets"],
    key: crypto.randomUUID(),
  },

  {
    title: "Data Management",
    data: ["Create and manage new hubs", "Handle user and admin sign up"],
    key: crypto.randomUUID(),
  },
] satisfies tileProps[];
