import { AUSTIN_ZIP_CODES } from "@/data/territories";

export type TerritoryResult =
  | { type: "austin" }
  | { type: "grand-rapids" }
  | { type: "invalid" };

const ZIP_PATTERN = /^\d{5}$/;

/**
 * Trim spaces, validate format, and return which rep should receive the lead.
 */
export function checkTerritory(rawInput: string): TerritoryResult {
  const zip = rawInput.trim();

  if (!zip || !ZIP_PATTERN.test(zip)) {
    return { type: "invalid" };
  }

  if (AUSTIN_ZIP_CODES.has(zip)) {
    return { type: "austin" };
  }

  return { type: "grand-rapids" };
}
