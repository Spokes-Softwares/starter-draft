import { Menu } from "lucide-react";
import { useIsMobile } from "../../hooks/use-mobile";
import { Button } from "../shadcn-ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../shadcn-ui/dropdown-menu";
import { SidebarMenuItemType } from "./sidebar";
import Link from "next/link";

type MobileMenuDropdownProps = {
  hubSidebarMenuItems: {
    title: string;
    items: SidebarMenuItemType[];
  }[];
};
export default function MobileMenuDropdown({
  hubSidebarMenuItems,
}: MobileMenuDropdownProps) {
  const menuItemsToRender = hubSidebarMenuItems.flatMap((item) => {
    return item.items;
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="default" size="icon" hidden={!useIsMobile()}>
            <Menu />
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        {menuItemsToRender.map((item) => (
          <DropdownMenuItem key={item.label}>
            <Link href={`${item.href}`} className="text-end">{item.label}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
