import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth
 * output group into a single audio stream.
 */
export const AudioDeduplication = {
  CombineDuplicateStreams: "COMBINE_DUPLICATE_STREAMS",
  None: "NONE",
} as const;
export type AudioDeduplication = (typeof AudioDeduplication)[keyof typeof AudioDeduplication] | (string & {});

export const audioDeduplicationSchema: EnumSchema<AudioDeduplication> =
  s.enumOf<AudioDeduplication>(AudioDeduplication);
