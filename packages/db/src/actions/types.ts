import { PostgrestError } from "@supabase/supabase-js";

export type ErrorType = string | null | PostgrestError;

export type ActionResultSuccess =
  | { error: ErrorType; data?: undefined }
  | { error?: ErrorType; data: { success: true; returnData?: string } };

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

export type HubOnboardInput = {
  tenantId: string;
  hubDisplayName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
