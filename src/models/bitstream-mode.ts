import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about
 * the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).
 */
export const BitstreamMode = {
  CompleteMain: "COMPLETE_MAIN",
  Commentary: "COMMENTARY",
  Dialogue: "DIALOGUE",
  Emergency: "EMERGENCY",
  HearingImpaired: "HEARING_IMPAIRED",
  MusicAndEffects: "MUSIC_AND_EFFECTS",
  VisuallyImpaired: "VISUALLY_IMPAIRED",
  VoiceOver: "VOICE_OVER",
} as const;
export type BitstreamMode = (typeof BitstreamMode)[keyof typeof BitstreamMode] | (string & {});

export const bitstreamModeSchema: EnumSchema<BitstreamMode> = s.enumOf<BitstreamMode>(BitstreamMode);
