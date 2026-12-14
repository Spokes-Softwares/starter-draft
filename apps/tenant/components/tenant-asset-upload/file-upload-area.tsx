import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";

type FileUploadAreaProps = {
  processFile: (file: File) => void;
};

export default function FileUploadArea({
  processFile,
}: FileUploadAreaProps): React.ReactElement {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  return (
    <label
      htmlFor="asset-list"
      onDragOver={(event) => {
        event.preventDefault(); // Required so the browser allows dropping
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) processFile(file);
      }}
      className={cn(
        "flex min-h-50 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors",
        isDragging
          ? "border-primary bg-primary/5"
          : "border-muted-foreground/25 hover:border-muted-foreground/50",
      )}
    >
      <input
        id="asset-list"
        type="file"
        accept=".csv,text/csv"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            processFile(file);
          }
          event.target.value = "";
        }}
      />

      <p className="text-sm font-medium">
        Drag and drop your CSV here, or click to browse
      </p>
      <p className="text-muted-foreground mt-1 text-xs">
        Accepted file types: .csv (max 5MB)
      </p>
    </label>
  );
}
