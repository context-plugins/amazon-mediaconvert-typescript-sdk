import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back
 * this audio-only stream instead of video in low-bandwidth scenarios. Represented as an
 * EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition
 * that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS
 * manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate
 * rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the
 * HLS manifest with DEFAULT=NO, AUTOSEL
 */
export const AudioTrackTypeHlsSettings = {
  AlternateAudioAutoSelectDefault: "ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT",
  AlternateAudioAutoSelect: "ALTERNATE_AUDIO_AUTO_SELECT",
  AlternateAudioNotAutoSelect: "ALTERNATE_AUDIO_NOT_AUTO_SELECT",
  AudioOnlyVariantStream: "AUDIO_ONLY_VARIANT_STREAM",
} as const;
export type AudioTrackTypeHlsSettings =
  | (typeof AudioTrackTypeHlsSettings)[keyof typeof AudioTrackTypeHlsSettings]
  | (string & {});

export const audioTrackTypeHlsSettingsSchema: EnumSchema<AudioTrackTypeHlsSettings> =
  s.enumOf<AudioTrackTypeHlsSettings>(AudioTrackTypeHlsSettings);
