"use client";

import { ThemeProvider } from "next-themes";
import ModeToggle from "@repo/ui/components/composites-ui/mode-toggle";
import MobileSidebarTrigger from "../../components/composites-ui/mobile-sidebar-trigger";
import { cn } from "../../lib/utils";

type AppShellProps = {
  children: React.ReactNode;
  /* Shows a burger button on mobile that opens the sidebar. Requires a SidebarProvider above the AppShell. */
  withSidebarTrigger?: boolean;
};

export function AppShell({ children, withSidebarTrigger }: AppShellProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true}>
      <div className="relative min-h-screen w-full flex-1">
        {withSidebarTrigger ? (
          <div className="fixed left-4 top-4 z-50">
            <MobileSidebarTrigger />
          </div>
        ) : null}
        <div className="fixed right-4 top-4 z-50">
          <ModeToggle />
        </div>
        <div
          className={cn(
            "min-h-screen p-6",
            withSidebarTrigger && "pt-16 md:pt-6",
          )}
        >
          {children}
        </div>
      </div>
    </ThemeProvider>
  );
}
