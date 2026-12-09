import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired
 * if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles
 * include only dialogue.
 */
export const SubtitlingType = {
  HearingImpaired: "HEARING_IMPAIRED",
  Standard: "STANDARD",
} as const;
export type SubtitlingType = (typeof SubtitlingType)[keyof typeof SubtitlingType] | (string & {});

export const subtitlingTypeSchema: EnumSchema<SubtitlingType> = s.enumOf<SubtitlingType>(SubtitlingType);
