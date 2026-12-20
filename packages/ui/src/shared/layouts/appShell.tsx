"use client";

import { ThemeProvider } from "next-themes";
import ModeToggle from "@repo/ui/components/composites-ui/mode-toggle";
import MobileMenuDropdown from "../../components/composites-ui/mobile-menu";
import { SidebarMenuItemType } from "../../components/composites-ui/sidebar";

type AppShellProps = {
  children: React.ReactNode;
  hubSidebarMenuItems?: {
    title: string;
    items: SidebarMenuItemType[];
  }[];
};

export function AppShell({ children, hubSidebarMenuItems }: AppShellProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true}>
      <div className="relative min-h-screen w-full flex-1">
        <div className="fixed right-4 top-4 z-50">
          <ModeToggle />
          {hubSidebarMenuItems ? (
            <MobileMenuDropdown hubSidebarMenuItems={hubSidebarMenuItems} />
          ) : null}
        </div>
        <div className="min-h-screen p-6">{children}</div>
      </div>
    </ThemeProvider>
  );
}
