import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When enabled, include 'clap' atom if appropriate for the video output settings. */
export const ClapAtom = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type ClapAtom = (typeof ClapAtom)[keyof typeof ClapAtom] | (string & {});

export const clapAtomSchema: EnumSchema<ClapAtom> = s.enumOf<ClapAtom>(ClapAtom);
