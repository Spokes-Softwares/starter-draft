import { AssetCsvRow } from "../forms/onboard-asset-schema";

export function detectDuplicateAssetReferences(
  rows: AssetCsvRow[],
): string | null {
  const seen = new Set<string>();

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!row) {
      continue;
    }

    const tag = row.reference_tag.trim().toLowerCase(); // if you want case-insensitive
    if (seen.has(tag)) {
      return `Row ${i + 2}: duplicate reference tag "${row.reference_tag}"`;
    }
    seen.add(tag);
  }

  return null;
}
