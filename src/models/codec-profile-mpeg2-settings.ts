import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Use Profile to set the MPEG-2 profile for the video output. */
export const CodecProfileMpeg2Settings = {
  Main: "MAIN",
  Profile422: "PROFILE_422",
} as const;
export type CodecProfileMpeg2Settings =
  | (typeof CodecProfileMpeg2Settings)[keyof typeof CodecProfileMpeg2Settings]
  | (string & {});

export const codecProfileMpeg2SettingsSchema: EnumSchema<CodecProfileMpeg2Settings> =
  s.enumOf<CodecProfileMpeg2Settings>(CodecProfileMpeg2Settings);
