"use client";

import { Menu } from "lucide-react";
import { Button } from "../shadcn-ui/button";
import { useSidebar } from "../shadcn-ui/sidebar";

/* Burger button that opens the sidebar sheet on mobile. Must be rendered inside a SidebarProvider. */
export default function MobileSidebarTrigger() {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      variant="default"
      size="icon"
      className="md:hidden"
      aria-label="Open navigation menu"
      onClick={toggleSidebar}
    >
      <Menu />
    </Button>
  );
}
