import { useRef } from "react";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/shadcn-ui/table";
import { AssetCsvRow } from "../forms/onboard-asset-schema";
import { cn } from "@repo/ui/lib/utils";

type AssetUploadPreviewTableProps = {
  rows: AssetCsvRow[];
  fileName?: string | null;
  onChangeFile: (file: File) => void;
  className?: string;
};

export default function AssetUploadPreviewTable({
  rows,
  fileName,
  onChangeFile,
  className,
}: AssetUploadPreviewTableProps): React.ReactElement {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn(className, "flex flex-col gap-4")}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          {fileName && (
            <p className="truncate text-sm font-medium">{fileName}</p>
          )}
          <p className="text-muted-foreground text-xs">
            {rows.length} {rows.length === 1 ? "asset" : "assets"} ready to
            import
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              onChangeFile(file);
            }
            event.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
        >
          Change file
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto scroll-auto rounded-xl border bg-primary/20">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Reference Tag</TableHead>
              <TableHead>Asset Type</TableHead>
              <TableHead>Service Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={`${row.reference_tag}-${index}`}>
                <TableCell className="font-medium">
                  {row.reference_tag}
                </TableCell>
                <TableCell>{row.asset_type}</TableCell>
                <TableCell>{row.service_status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <p className="text-muted-foreground text-xs">
        Showing {rows.length} assets
      </p>
    </div>
  );
}
