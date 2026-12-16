import { AssetType } from "@repo/db/queries/get-actions/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import AnimationFadeIn from "@repo/ui/shared/animations/fadein-animation";

type AvailableAssetTypesProps = {
  assetTypeList: AssetType[];
};

export default function AvailableAssetTypes({
  assetTypeList,
}: AvailableAssetTypesProps): React.ReactElement {
  return (
    <Card className="h-full min-h-0">
      <CardHeader className="shrink-0">
        <p className="text-lg">Your available Asset Types</p>
        <CardDescription>
          These are what you are able to append to your assets in your csv file.
          If you wish to add or change this list, please click{" "}
          <a href="/assets/asset-types" className="underline">
            here.
          </a>
        </CardDescription>
      </CardHeader>
      <CardContent className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-4 overflow-y-auto">
        {assetTypeList.map((type, index) => (
          <AnimationFadeIn delay={100 + index * 100}  key={type.id}>
            <div className="p-2 border rounded-xl bg-primary/20">
              {type.asset_type}
            </div>
          </AnimationFadeIn>
        ))}
      </CardContent>
    </Card>
  );
}
