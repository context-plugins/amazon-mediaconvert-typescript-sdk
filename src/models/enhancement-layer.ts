import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether a Dolby Vision component is present in the track. */
export const EnhancementLayer = {
  Present: "PRESENT",
  Absent: "ABSENT",
} as const;
export type EnhancementLayer = (typeof EnhancementLayer)[keyof typeof EnhancementLayer] | (string & {});

export const enhancementLayerSchema: EnumSchema<EnhancementLayer> =
  s.enumOf<EnhancementLayer>(EnhancementLayer);
