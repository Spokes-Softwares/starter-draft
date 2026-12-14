import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import { listAssetsForTenant } from "@repo/db/queries/get-actions/list-tenant-assets";
import { createSupabaseServerClient } from "@repo/db/server";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import signOutAction from "@repo/db/actions/sign-out-action";
import { Asset } from "@repo/db/queries/get-actions/types";

function AssetPageOverviewContent({
  tenantAssets,
}: {
  tenantAssets: Asset[];
}): React.ReactElement {
  return (
    <section className="grid grid-cols-3 gap-4">
      {tenantAssets.map((asset) => (
        <div key={asset.id}>
          <p>{asset.reference_tag}</p>
        </div>
      ))}
    </section>
  );
}

export default async function AssetPageOverview(): Promise<React.ReactElement> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;
  if (!tenantId) {
    await signOutAction();
    throw new Error("No tenant id");
  }
  const tenantAssets = await listAssetsForTenant(client, tenantId);

  return (
    <PageShell>
      <PageHeader
        title="Asset Overviews"
        description="Here you can view a brief overview of your assets.
        To make it slightly easier to view, they are split up by asset types."
      />
      <AssetPageOverviewContent tenantAssets={tenantAssets} />
    </PageShell>
  );
}
