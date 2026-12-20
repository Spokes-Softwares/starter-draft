import { SidebarMenuItemType } from "@repo/ui/components/composites-ui/sidebar";
import { Bot, House, LucideBlocks } from "lucide-react";

/* 
Hubs should have: 
- A dashboard page
- A maintenance page
- An order parts page
- An assets page
- A settings page

*/

export const hubsSidebarMenuItems: {
  title: string;
  items: SidebarMenuItemType[];
}[] = [
  {
    title: "Overviews",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      {
        icon: House,
        label: "Maintenance",
        href: "/maintenance",
      },
      {
        label: "Assets",
        href: "/assets",
      },
      {
        label: "Order parts",
        href: "/order-parts",
      },
      {
        label: "Settings",
        href: "/settings",
      },
    ],
  },
];
