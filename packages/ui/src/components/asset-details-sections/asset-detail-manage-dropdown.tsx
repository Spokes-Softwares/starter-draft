"use client";

import { EllipsisVertical, Pencil, Trash } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "../shadcn-ui/button/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../shadcn-ui/dropdown-menu";
import AssetDetailDeleteDialog, {
  AssetDetailDeleteCopy,
  AssetDetailDeleteResult,
} from "./asset-detail-delete-dialog";

export type AssetDetailMenuCopy = {
  label: string;
  edit: string;
  remove: string;
};

/**
 * This is the shared dropdown for each item selected. Here we are able to edit and delete asset details
 * @param 
 * @returns 
 */
export default function AssetDetailManageDropdown({
  itemId,
  setIsEditing,
  menuCopy,
  deleteCopy,
  onDelete,
}: {
  itemId: string;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  menuCopy: AssetDetailMenuCopy;
  deleteCopy: AssetDetailDeleteCopy;
  onDelete: (id: string) => Promise<AssetDetailDeleteResult>;
}) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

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
            <DropdownMenuLabel>{menuCopy.label}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setIsEditing(true)}>
              <Pencil />
              {menuCopy.edit}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setIsDeleteOpen(true)}>
              <Trash className="text-destructive" />
              {menuCopy.remove}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <AssetDetailDeleteDialog
        isOpen={isDeleteOpen}
        setIsOpen={setIsDeleteOpen}
        itemId={itemId}
        copy={deleteCopy}
        onDelete={onDelete}
      />
    </>
  );
}
