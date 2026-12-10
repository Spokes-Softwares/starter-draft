import { SidebarMenuItemType } from "@repo/ui/components/composites-ui/sidebar";
import { Bot, ChartColumn, Map, PieChart } from "lucide-react";

export const tenantSidebarMenuItems: {
  title: string;
  items: SidebarMenuItemType[];
}[] = [
  {
    title: "Overview",
    items: [
      { icon: PieChart, label: "Dashboard", href: "/dashboard" },
      {
        icon: Map,
        label: "Hubs",
        href: "/hubs",
        dropDownItems: [
          {
            label: "Overview",
            href: "/hubs",
          },
          {
            label: "Locations",
            href: "/hubs/locations",
          },
        ],
      },
      {
        icon: Bot,
        label: "Assets",
        href: "/assets",
        dropDownItems: [
          {
            label: "All Assets",
            href: "/assets",
          },
              {
            label: "Onboard Assets",
            href: "/onboard-assets",
          },
          {
            label: "Service Types",
            href: "/assets/service-types",
          },
        ],
      },
      {
        icon: Bot,
        label: "Maintenance",
        dropDownItems: [
          {
            label: "Maintenance Plans",
            href: "/maintenance-plans",
          },
          {
            label: "Asset Status Types",
            href: "/status-types",
          },
        ],
      },
    ],
  },
  {
    title: "Reports",
    items: [
      { icon: ChartColumn, label: "Weekly Report", href: "/reports/weekly" },
      { icon: ChartColumn, label: "Monthly Report", href: "/reports/monthly" },
      { icon: ChartColumn, label: "Annual Report", href: "/reports/annual" },
    ],
  },
];
