import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting to control the values that MediaConvert puts in your HLS parent playlist to
 * control how the client player selects which audio track to play. Choose Audio-only variant stream
 * (AUDIO_ONLY_VARIANT_STREAM) for any variant that you want to prohibit the client from playing
 * with video. This causes MediaConvert to represent the variant as an EXT-X-STREAM-INF in the HLS
 * manifest. The other options for this setting determine the values that MediaConvert writes for
 * the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more
 * information about these attri
 */
export const AudioTrackType = {
  AlternateAudioAutoSelectDefault: "ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT",
  AlternateAudioAutoSelect: "ALTERNATE_AUDIO_AUTO_SELECT",
  AlternateAudioNotAutoSelect: "ALTERNATE_AUDIO_NOT_AUTO_SELECT",
  AudioOnlyVariantStream: "AUDIO_ONLY_VARIANT_STREAM",
} as const;
export type AudioTrackType = (typeof AudioTrackType)[keyof typeof AudioTrackType] | (string & {});

export const audioTrackTypeSchema: EnumSchema<AudioTrackType> = s.enumOf<AudioTrackType>(AudioTrackType);
