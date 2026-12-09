import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Use Level to set the MPEG-2 level for the video output. */
export const CodecLevelMpeg2Settings = {
  Auto: "AUTO",
  Low: "LOW",
  Main: "MAIN",
  High1440: "HIGH1440",
  High: "HIGH",
} as const;
export type CodecLevelMpeg2Settings =
  | (typeof CodecLevelMpeg2Settings)[keyof typeof CodecLevelMpeg2Settings]
  | (string & {});

export const codecLevelMpeg2SettingsSchema: EnumSchema<CodecLevelMpeg2Settings> =
  s.enumOf<CodecLevelMpeg2Settings>(CodecLevelMpeg2Settings);
