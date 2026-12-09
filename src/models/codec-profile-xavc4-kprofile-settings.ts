import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit,
 * 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.
 */
export const CodecProfileXavc4KProfileSettings = {
  High: "HIGH",
  High422: "HIGH_422",
} as const;
export type CodecProfileXavc4KProfileSettings =
  | (typeof CodecProfileXavc4KProfileSettings)[keyof typeof CodecProfileXavc4KProfileSettings]
  | (string & {});

export const codecProfileXavc4KProfileSettingsSchema: EnumSchema<CodecProfileXavc4KProfileSettings> =
  s.enumOf<CodecProfileXavc4KProfileSettings>(CodecProfileXavc4KProfileSettings);
