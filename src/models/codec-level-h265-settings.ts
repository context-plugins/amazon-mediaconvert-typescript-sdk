import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** H.265 Level. */
export const CodecLevelH265Settings = {
  Auto: "AUTO",
  Level1: "LEVEL_1",
  Level2: "LEVEL_2",
  Level21: "LEVEL_2_1",
  Level3: "LEVEL_3",
  Level31: "LEVEL_3_1",
  Level4: "LEVEL_4",
  Level41: "LEVEL_4_1",
  Level5: "LEVEL_5",
  Level51: "LEVEL_5_1",
  Level52: "LEVEL_5_2",
  Level6: "LEVEL_6",
  Level61: "LEVEL_6_1",
  Level62: "LEVEL_6_2",
} as const;
export type CodecLevelH265Settings =
  | (typeof CodecLevelH265Settings)[keyof typeof CodecLevelH265Settings]
  | (string & {});

export const codecLevelH265SettingsSchema: EnumSchema<CodecLevelH265Settings> =
  s.enumOf<CodecLevelH265Settings>(CodecLevelH265Settings);
