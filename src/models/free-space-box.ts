import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Inserts a free-space box immediately after the moov box. */
export const FreeSpaceBox = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type FreeSpaceBox = (typeof FreeSpaceBox)[keyof typeof FreeSpaceBox] | (string & {});

export const freeSpaceBoxSchema: EnumSchema<FreeSpaceBox> = s.enumOf<FreeSpaceBox>(FreeSpaceBox);
