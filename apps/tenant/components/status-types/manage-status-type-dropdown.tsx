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
import { Dispatch, SetStateAction, useState } from "react";
import DeleteStatusTypeDialog from "./delete-status-type-dialog";

export default function ManageStatusTypeDropdown({
  statusId,
  setIsEditing,
}: {
  statusId: string;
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
            <DropdownMenuLabel>Manage Status</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => {
                setIsEditing(true);
              }}
            >
              <Pencil />
              Edit Status
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setIsOpen(true)}>
              <Trash className="text-destructive" />
              Delete Status
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteStatusTypeDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        statusId={statusId}
      />
    </>
  );
}
