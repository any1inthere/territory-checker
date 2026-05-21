/**
 * Austin's territory ZIP codes by region.
 *
 * HOW TO UPDATE:
 * - To ADD a ZIP to Austin: add the 5-digit string to the appropriate region array below,
 *   then add it to AUSTIN_ZIP_CODES (or it will be picked up automatically via flatten).
 * - To REMOVE a ZIP from Austin: delete it from its region array.
 * - ZIPs not listed here route to Grand Rapids Rep when valid (5 digits).
 */

export type TerritoryRegion = {
  name: string;
  zipCodes: string[];
};

/** Austin's territories — grouped for display on the homepage */
export const AUSTIN_TERRITORIES: TerritoryRegion[] = [
  {
    name: "Muskegon",
    zipCodes: ["49440", "49441", "49442", "49443", "49444", "49445"],
  },
  {
    name: "Grand Haven",
    zipCodes: ["49417", "49456", "49409"],
  },
  {
    name: "Holland",
    zipCodes: ["49422", "49423", "49424"],
  },
  {
    name: "Whitehall",
    zipCodes: ["49461", "49437"],
  },
  {
    name: "Saugatuck",
    zipCodes: ["49453", "49408"],
  },
];

/**
 * Flat Set of all Austin ZIP codes for fast lookup.
 * Rebuilt from AUSTIN_TERRITORIES — no need to edit this directly.
 */
export const AUSTIN_ZIP_CODES: ReadonlySet<string> = new Set(
  AUSTIN_TERRITORIES.flatMap((t) => t.zipCodes),
);
