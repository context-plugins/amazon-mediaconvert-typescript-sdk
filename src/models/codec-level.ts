import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify an H.264 level that is consistent with your output video settings. If you aren't sure
 * what level to specify, choose Auto.
 */
export const CodecLevel = {
  Auto: "AUTO",
  Level1: "LEVEL_1",
  Level11: "LEVEL_1_1",
  Level12: "LEVEL_1_2",
  Level13: "LEVEL_1_3",
  Level2: "LEVEL_2",
  Level21: "LEVEL_2_1",
  Level22: "LEVEL_2_2",
  Level3: "LEVEL_3",
  Level31: "LEVEL_3_1",
  Level32: "LEVEL_3_2",
  Level4: "LEVEL_4",
  Level41: "LEVEL_4_1",
  Level42: "LEVEL_4_2",
  Level5: "LEVEL_5",
  Level51: "LEVEL_5_1",
  Level52: "LEVEL_5_2",
} as const;
export type CodecLevel = (typeof CodecLevel)[keyof typeof CodecLevel] | (string & {});

export const codecLevelSchema: EnumSchema<CodecLevel> = s.enumOf<CodecLevel>(CodecLevel);
