import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always keep the default value (SELF_CONTAINED) for this setting. */
export const Reference = {
  SelfContained: "SELF_CONTAINED",
  External: "EXTERNAL",
} as const;
export type Reference = (typeof Reference)[keyof typeof Reference] | (string & {});

export const referenceSchema: EnumSchema<Reference> = s.enumOf<Reference>(Reference);
