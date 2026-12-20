"use client";

import { Button } from "@repo/ui/components/shadcn-ui/button/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@repo/ui/components/shadcn-ui/dropdown-menu";
import { EllipsisVertical, Pencil, Trash } from "lucide-react";
import DeleteMaintenancePlanDialog from "./delete-maintenance-plan-dialog";
import { Dispatch, SetStateAction, useState } from "react";

export default function ManagePlanDropdown({
  planId,
  setIsEditing,
}: {
  planId: string;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="absolute top-2 right-2"
          render={
            <Button variant="ghost" className="w-fit rounded-sm">
              <EllipsisVertical />
            </Button>
          }
        />
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Manage Plan</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => {
                setIsEditing(true);
              }}
            >
              <Pencil />
              Edit Plan
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setIsOpen(true)}>
              <Trash className="text-destructive" />
              Delete Plan
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteMaintenancePlanDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        planId={planId}
      />
    </>
  );
}
