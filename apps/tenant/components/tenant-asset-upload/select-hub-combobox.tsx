import { TenantHub } from "@repo/db/queries/get-actions/types";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@repo/ui/components/shadcn-ui/combobox";
import React from "react";

type HubComboboxProps = {
  tenantHubList: TenantHub[];
  setSelectedHub: (hub: TenantHub | null) => void;
  selectedHub: TenantHub | null;
};

export function HubCombobox({
  tenantHubList,
  setSelectedHub,
  selectedHub,
}: HubComboboxProps): React.ReactElement {
  return (
    <Combobox
      items={tenantHubList}
      value={selectedHub}
      onValueChange={setSelectedHub}
      itemToStringLabel={(hub) => hub.display_name}
      itemToStringValue={(hub) => hub.id}
    >
      <ComboboxInput placeholder="Select hub" className="rounded-xl" />
      <ComboboxContent>
        <ComboboxEmpty>No hubs found</ComboboxEmpty>
        <ComboboxList>
          {(hub: TenantHub) => (
            <ComboboxItem key={hub.id} value={hub}>
              {hub.display_name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
