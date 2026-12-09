import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When encoding 3/2 audio, controls whether the LFE channel is enabled */
export const LfeControl = {
  Lfe: "LFE",
  NoLfe: "NO_LFE",
} as const;
export type LfeControl = (typeof LfeControl)[keyof typeof LfeControl] | (string & {});

export const lfeControlSchema: EnumSchema<LfeControl> = s.enumOf<LfeControl>(LfeControl);
