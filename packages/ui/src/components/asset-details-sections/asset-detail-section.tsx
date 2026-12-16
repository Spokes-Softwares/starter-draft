"use client";

import { Dispatch, Fragment, ReactNode, SetStateAction, useState } from "react";
import AnimationFadeIn from "../../shared/animations/fadein-animation";
import { Button } from "../shadcn-ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "../shadcn-ui/card";
import { Heading } from "../shadcn-ui/heading";
import {
  AssetDetailDeleteCopy,
  AssetDetailDeleteResult,
} from "./asset-detail-delete-dialog";
import AssetDetailFormDialog, {
  AssetDetailFormCopy,
} from "./asset-detail-form-dialog";
import AssetDetailManageDropdown, {
  AssetDetailMenuCopy,
} from "./asset-detail-manage-dropdown";

export type AssetDetailRecord = { id: string };

export type AssetDetailRow = { title: string; data: ReactNode };

export type AssetDetailCopy = {
  create: AssetDetailFormCopy;
  edit: AssetDetailFormCopy;
  remove: AssetDetailDeleteCopy;
  menu: AssetDetailMenuCopy;
};

export type AssetDetailFormState<TItem extends AssetDetailRecord> = {
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  selectedItem: TItem | undefined;
};

export type AssetDetailSectionProps<TItem extends AssetDetailRecord> = {
  heading: string;
  description: ReactNode;
  items: TItem[];
  emptyMessage: ReactNode;
  copy: AssetDetailCopy;
  renderItemTitle: (item: TItem) => ReactNode;
  getItemDescription: (item: TItem) => ReactNode;
  getDetailRows: (item: TItem) => AssetDetailRow[];
  renderDetailHeader?: (item: TItem) => ReactNode;
  renderForm: (state: AssetDetailFormState<TItem>) => ReactNode;
  onDelete: (id: string) => Promise<AssetDetailDeleteResult>;
  sectionId?: string;
  className?: string;
};

/**
 * This is the shared component to view and manage assets.
 * You can still manage the inputs of the pages via their own sections in their relevant apps
 *
 * @param
 * @returns
 */
export default function AssetDetailSection<TItem extends AssetDetailRecord>({
  heading,
  description,
  items,
  emptyMessage,
  copy,
  renderItemTitle,
  getItemDescription,
  getDetailRows,
  renderDetailHeader,
  renderForm,
  onDelete,
  sectionId,
  className,
}: AssetDetailSectionProps<TItem>):React.ReactElement {
  const [selectedItemId, setSelectedItemId] = useState(items[0]?.id);
  const [isEditing, setIsEditing] = useState(false);

  /* Falls back to the first item when the selected one has been deleted. */
  const selectedItem =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  return (
    <section id={sectionId} className={className}>
      <Card>
        <CardHeader className="flex">
          <div>
            <Heading variant="h3">{heading}</Heading>
            <CardDescription className="flex items-center">
              {description}
            </CardDescription>
          </div>
          <AssetDetailFormDialog
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            createCopy={copy.create}
            editCopy={copy.edit}
            renderForm={(setIsOpen) => (
              /* The key remounts the form, so its default values reset when switching between create and edit or between items. */
              <Fragment key={`${isEditing}-${selectedItem?.id ?? "new"}`}>
                {renderForm({
                  isEditing,
                  setIsEditing,
                  setIsOpen,
                  selectedItem,
                })}
              </Fragment>
            )}
          />
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4 border rounded-xl p-4 scroll-auto overflow-auto max-h-[400px]">
            {items.length === 0 && <p className="font-light">{emptyMessage}</p>}
            {items.map((item, index) => (
              <AnimationFadeIn key={item.id} delay={100 + index * 100}>
                <Button
                  onClick={() => setSelectedItemId(item.id)}
                  aria-pressed={item.id === selectedItem?.id}
                  className="p-4 flex flex-col items-start h-fit w-full dark:bg-primary/20 text-white gap-0"
                >
                  <p className="font-bold">{renderItemTitle(item)}</p>
                  <p className="font-light">{getItemDescription(item)}</p>
                </Button>
              </AnimationFadeIn>
            ))}
          </div>

          {selectedItem && (
            <div className="flex flex-col gap-2 border rounded-xl p-4 relative scroll-auto overflow-auto max-h-[400px]">
              <AssetDetailManageDropdown
                itemId={selectedItem.id}
                setIsEditing={setIsEditing}
                menuCopy={copy.menu}
                deleteCopy={copy.remove}
                onDelete={onDelete}
              />
              {renderDetailHeader?.(selectedItem)}
              {getDetailRows(selectedItem).map((row) => (
                <div className="grid" key={row.title}>
                  <p className="text-lg underline">{row.title}</p>
                  <p className="font-light">{row.data}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
