import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the file format for your wave audio output. To use a RIFF wave format: Keep the default
 * value, RIFF. If your output audio is likely to exceed 4GB in file size, or if you otherwise need
 * the extended support of the RF64 format: Choose RF64. If your player only supports the extensible
 * wave format: Choose Extensible.
 */
export const Format = {
  Riff: "RIFF",
  Rf64: "RF64",
  Extensible: "EXTENSIBLE",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
