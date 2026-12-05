/** Matches packages/db/supabase auth + tenant-hub + domain seeds */

export const SEED_PASSWORD = "securepassword";
export const UNKNOWN_ID = "99999999-9999-4999-8999-999999999999";

// Operator
export const OPERATOR_ID = "11111111-1111-4111-8111-111111111111";
export const OPERATOR_EMAIL = "operator1@spokes.test";

// Tenant user
export const TENANT_USER_ID = "22222222-2222-4222-8222-222222222221";
export const TENANT_EMAIL = "tenant1@spokes.test";

// Hub admin
export const HUB_ADMIN_ID = "33333333-3333-4333-8333-333333333331";
export const HUB_ADMIN_EMAIL = "hub1@spokes.test";

// Hub user
export const HUB_USER_ID = "33333333-3333-4333-8333-333333333335";
export const HUB_USER_EMAIL = "hub1-user@spokes.test";

// Own graph (Tenant One → Hub One–Six)
export const TENANT_ONE_ID = "44444444-4444-4444-8444-444444444441";
export const HUB_ONE_ID = "55555555-5555-4555-8555-555555555551";
export const HUB_TWO_ID = "55555555-5555-4555-8555-555555555552";
export const HUB_THREE_ID = "55555555-5555-4555-8555-555555555553";
export const HUB_FOUR_ID = "55555555-5555-4555-8555-555555555554";
export const HUB_FIVE_ID = "55555555-5555-4555-8555-555555555555";
export const HUB_SIX_ID = "55555555-5555-4555-8555-555555555556";

// Denial targets (Tenant Two → Hub Seven, Hub Eight) — IDs only, no sign-in
export const TENANT_TWO_ID = "44444444-4444-4444-8444-444444444442";
export const HUB_SEVEN_ID = "55555555-5555-4555-8555-555555555557";
export const HUB_EIGHT_ID = "55555555-5555-4555-8555-555555555558";

// hub_users.id from tenant-hub-seed.sql (Hub One admin / user)
export const HUB_ONE_ADMIN_HUB_USER_ID =
  "77777777-7777-4777-8777-777777777701";
export const HUB_ONE_MEMBER_HUB_USER_ID =
  "77777777-7777-4777-8777-777777777702";

// Sample seed assets from assets-seed.sql
export const HUB_ONE_ASSET_ONE_ID = "88888888-8888-4888-8888-888888880101";
export const HUB_ONE_ASSET_ONE_TAG = "H1-A01";

// Sample maintenance tier (Tenant One Safety check)
export const TENANT_ONE_SAFETY_CHECK_TIER_ID =
  "66666666-6666-4666-8666-666666666611";

// Tenant One asset type / service status samples
export const TENANT_ONE_BIKE_TYPE_ID = "aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaa01";
export const TENANT_ONE_IN_SERVICE_STATUS_ID =
  "bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbb01";
