import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To create assets that have the same TIC values in each audio track, keep the default value Share
 * TICs. To create assets that have unique TIC values for each audio track, choose Use unique TICs.
 */
export const UniqueTicPerAudioTrack = {
  ReserveUniqueTicsPerTrack: "RESERVE_UNIQUE_TICS_PER_TRACK",
  SameTicsPerTrack: "SAME_TICS_PER_TRACK",
} as const;
export type UniqueTicPerAudioTrack =
  | (typeof UniqueTicPerAudioTrack)[keyof typeof UniqueTicPerAudioTrack]
  | (string & {});

export const uniqueTicPerAudioTrackSchema: EnumSchema<UniqueTicPerAudioTrack> =
  s.enumOf<UniqueTicPerAudioTrack>(UniqueTicPerAudioTrack);
