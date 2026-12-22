import { SidebarMenuItemType } from "@repo/ui/components/composites-ui/sidebar";
import { Bike, Package, Settings, Wrench } from "lucide-react";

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
        icon: Wrench,
        label: "Maintenance",
        href: "/maintenance",
      },
      {
        icon: Bike,
        label: "Assets",
        href: "/assets",
      },
      {
        icon: Package,
        label: "Order parts",
        href: "/order-parts",
      },
      {
        icon: Settings,
        label: "Settings",
        href: "/settings",
      },
    ],
  },
];
