import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert selects audio content within your input. The default is Track. PID:
 * Select audio by specifying the Packet Identifier (PID) values for MPEG Transport Stream inputs.
 * Use this when you know the exact PID values of your audio streams. Track: Default. Select audio
 * by track number. This is the most common option and works with most input container formats. If
 * more types of audio data get recognized in the future, these numberings may shift, but the
 * numberings used for Stream mode will not. Language code: Select audio by language using an ISO
 * 639-2 or ISO 639-3 three-letter c
 */
export const SelectorType = {
  Pid: "PID",
  Track: "TRACK",
  LanguageCode: "LANGUAGE_CODE",
  HlsRenditionGroup: "HLS_RENDITION_GROUP",
  AllPcm: "ALL_PCM",
  Stream: "STREAM",
} as const;
export type SelectorType = (typeof SelectorType)[keyof typeof SelectorType] | (string & {});

export const selectorTypeSchema: EnumSchema<SelectorType> = s.enumOf<SelectorType>(SelectorType);
