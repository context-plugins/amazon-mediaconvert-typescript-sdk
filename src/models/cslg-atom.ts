import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When enabled, file composition times will start at zero, composition times in the 'ctts'
 * (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift
 * least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with
 * Apple players and tools.
 */
export const CslgAtom = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type CslgAtom = (typeof CslgAtom)[keyof typeof CslgAtom] | (string & {});

export const cslgAtomSchema: EnumSchema<CslgAtom> = s.enumOf<CslgAtom>(CslgAtom);
