import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent
 * manifest. When you choose Flag, MediaConvert includes the parameter
 * CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track.
 * When you keep the default choice, Don't flag, MediaConvert leaves this parameter out. The DVS
 * flag can help with accessibility on Apple devices. For more information, see the Apple
 * documentation.
 */
export const DescriptiveVideoServiceFlag = {
  DontFlag: "DONT_FLAG",
  Flag: "FLAG",
} as const;
export type DescriptiveVideoServiceFlag =
  | (typeof DescriptiveVideoServiceFlag)[keyof typeof DescriptiveVideoServiceFlag]
  | (string & {});

export const descriptiveVideoServiceFlagSchema: EnumSchema<DescriptiveVideoServiceFlag> =
  s.enumOf<DescriptiveVideoServiceFlag>(DescriptiveVideoServiceFlag);
