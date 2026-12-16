import { PostgrestError } from "@supabase/supabase-js";

export type ErrorType = string | null | PostgrestError;

export type ActionResultSuccess =
  | { error: ErrorType; data?: undefined }
  | { error?: ErrorType; data: { success: true; returnData?: string } };

export type DuplicateReferenceConflict = {
  kind: "duplicate_reference_tags";
  tags: string[];
};

export type CreateAssetsResult =
  | { error: ErrorType; data?: undefined; conflict?: undefined }
  | { error?: undefined; data: { success: true }; conflict?: undefined }
  | {
      error?: undefined;
      data?: undefined;
      conflict: DuplicateReferenceConflict;
    };

export type CreateAssetsOptions = {
  allowDuplicateReferences?: boolean;
};

export type NewPlanFormValues = {
  name: string;
  metadata: {
    description: string;
    parts?: string | undefined;
    timeToComplete?: string | undefined;
    estimatedCost?: string | undefined;
    rrp?: string | undefined;
    additionalInformation?: string | undefined;
  };
};

export type NewStatusTypeFormValues = {
  name: string;
  metadata: {
    description: string;
    additionalInformation?: string | undefined;
    colour?: string | undefined;
  };
};

export type NewAssetTypeFormValues = {
  name: string;
  metadata: {
    description: string;
    additionalInformation?: string | undefined;
  };
};

export type HubOnboardInput = {
  tenantId: string;
  hubDisplayName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
