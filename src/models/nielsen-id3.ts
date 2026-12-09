import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an
 * equivalent ID3 tag will be inserted in the output.
 */
export const NielsenId3 = {
  Insert: "INSERT",
  None: "NONE",
} as const;
export type NielsenId3 = (typeof NielsenId3)[keyof typeof NielsenId3] | (string & {});

export const nielsenId3Schema: EnumSchema<NielsenId3> = s.enumOf<NielsenId3>(NielsenId3);
