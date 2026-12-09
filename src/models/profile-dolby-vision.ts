import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision
 * metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color
 * space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in
 * your output. Your input must include Dolby Vision metadata.
 */
export const ProfileDolbyVision = {
  Profile5: "PROFILE_5",
  Profile81: "PROFILE_8_1",
} as const;
export type ProfileDolbyVision = (typeof ProfileDolbyVision)[keyof typeof ProfileDolbyVision] | (string & {});

export const profileDolbyVisionSchema: EnumSchema<ProfileDolbyVision> =
  s.enumOf<ProfileDolbyVision>(ProfileDolbyVision);
