"use client";

import { Plus } from "lucide-react";
import { Dispatch, ReactNode, SetStateAction, useState } from "react";
import { Button } from "../shadcn-ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../shadcn-ui/dialog";

export type AssetDetailFormCopy = {
  title: string;
  description: string;
};

export default function AssetDetailFormDialog({
  isEditing,
  setIsEditing,
  createCopy,
  editCopy,
  renderForm,
}: {
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  createCopy: AssetDetailFormCopy;
  editCopy: AssetDetailFormCopy;
  renderForm: (setIsOpen: Dispatch<SetStateAction<boolean>>) => ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const copy = isEditing ? editCopy : createCopy;

  return (
    <Dialog
      open={isOpen || isEditing}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          setIsEditing(false);
        }
      }}
    >
      <DialogTrigger
        render={
          <Button className="ml-auto" onClick={() => setIsOpen(true)}>
            <Plus />
            Create New
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>
        {renderForm(setIsOpen)}
      </DialogContent>
    </Dialog>
  );
}
