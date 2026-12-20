"use client";

import { AppShell } from "@repo/ui/shared/layouts/appShell";
import { hubsSidebarMenuItems } from "./navConfig";

export function HubsAppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppShell hubSidebarMenuItems={hubsSidebarMenuItems}>{children}</AppShell>
  );
}
