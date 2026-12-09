import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bitstreamModeAc4SettingsSchema,
  type BitstreamModeAc4Settings,
} from "./bitstream-mode-ac4-settings.js";
import { codingModeAc4SettingsSchema, type CodingModeAc4Settings } from "./coding-mode-ac4-settings.js";
import {
  dynamicRangeCompressionFlatPanelTvSchema,
  type DynamicRangeCompressionFlatPanelTv,
} from "./dynamic-range-compression-flat-panel-tv.js";
import {
  dynamicRangeCompressionHomeTheaterSchema,
  type DynamicRangeCompressionHomeTheater,
} from "./dynamic-range-compression-home-theater.js";
import {
  dynamicRangeCompressionPortableHeadphonesSchema,
  type DynamicRangeCompressionPortableHeadphones,
} from "./dynamic-range-compression-portable-headphones.js";
import {
  dynamicRangeCompressionPortableSpeakersSchema,
  type DynamicRangeCompressionPortableSpeakers,
} from "./dynamic-range-compression-portable-speakers.js";
import { stereoDownmixSchema, type StereoDownmix } from "./stereo-downmix.js";

export type Ac4Settings = {
  /**
   * Specify the average bitrate in bits per second. Leave blank to use the default bitrate for the
   * coding mode you select according to ETSI TS 103 190. Valid bitrates for coding mode 2.0
   * (stereo): 48000, 64000, 96000, 128000, 144000, 192000, 256000, 288000, 320000, 384000, 448000,
   * 512000, or 768000. Valid bitrates for coding mode 5.1 (3/2 with LFE): 96000, 128000, 144000,
   * 192000, 256000, 288000, 320000, 384000, 448000, 512000, or 768000. Valid bitrates for coding
   * mode 5.1.4 (immersive): 192000, 256000, 288000, 320000, 384000, 448000, 512000, or 768000.
   */
  bitrate?: number;
  /**
   * Specify the bitstream mode for the AC-4 stream that the encoder emits. For more information
   * about the AC-4 bitstream mode, see ETSI TS 103 190. Maps to dlb_paec_ac4_bed_classifier in the
   * encoder implementation. - COMPLETE_MAIN: Complete Main (standard mix) - EMERGENCY: Stereo
   * Emergency content
   */
  bitstreamMode?: BitstreamModeAc4Settings;
  /**
   * Dolby AC-4 coding mode. Determines number of channels. Maps to dlb_paec_ac4_bed_channel_config
   * in the encoder implementation. - CODING_MODE_2_0: 2.0 (stereo) - maps to
   * DLB_PAEC_AC4_BED_CHANNEL_CONFIG_20 - CODING_MODE_3_2_LFE: 5.1 surround - maps to
   * DLB_PAEC_AC4_BED_CHANNEL_CONFIG_51 - CODING_MODE_5_1_4: 5.1.4 immersive - maps to
   * DLB_PAEC_AC4_BED_CHANNEL_CONFIG_514
   */
  codingMode?: CodingModeAc4Settings;
  /**
   * Choose the Dolby AC-4 dynamic range control (DRC) profile that MediaConvert uses when encoding
   * the metadata in the Dolby AC-4 stream for the specified decoder mode. For information about the
   * Dolby AC-4 DRC profiles, see the Dolby AC-4 specification.
   */
  dynamicRangeCompressionFlatPanelTv?: DynamicRangeCompressionFlatPanelTv;
  /**
   * Choose the Dolby AC-4 dynamic range control (DRC) profile that MediaConvert uses when encoding
   * the metadata in the Dolby AC-4 stream for the specified decoder mode. For information about the
   * Dolby AC-4 DRC profiles, see the Dolby AC-4 specification.
   */
  dynamicRangeCompressionHomeTheater?: DynamicRangeCompressionHomeTheater;
  /**
   * Choose the Dolby AC-4 dynamic range control (DRC) profile that MediaConvert uses when encoding
   * the metadata in the Dolby AC-4 stream for the specified decoder mode. For information about the
   * Dolby AC-4 DRC profiles, see the Dolby AC-4 specification.
   */
  dynamicRangeCompressionPortableHeadphones?: DynamicRangeCompressionPortableHeadphones;
  /**
   * Choose the Dolby AC-4 dynamic range control (DRC) profile that MediaConvert uses when encoding
   * the metadata in the Dolby AC-4 stream for the specified decoder mode. For information about the
   * Dolby AC-4 DRC profiles, see the Dolby AC-4 specification.
   */
  dynamicRangeCompressionPortableSpeakers?: DynamicRangeCompressionPortableSpeakers;
  /**
   * Specify a value for the following Dolby AC-4 setting: Left only/Right only center mix.
   * MediaConvert uses this value for downmixing. How the service uses this value depends on the
   * value that you choose for Stereo downmix. Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0,
   * and -infinity. The value -infinity mutes the channel. This setting applies only if you keep the
   * default value of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different
   * value for Coding mode, the service ignores Left only/Right only center.
   */
  loRoCenterMixLevel?: number;
  /**
   * Specify a value for the following Dolby AC-4 setting: Left only/Right only surround mix.
   * MediaConvert uses this value for downmixing. How the service uses this value depends on the
   * value that you choose for Stereo downmix. Valid values: -1.5, -3.0, -4.5, -6.0, and -infinity.
   * The value -infinity mutes the channel. This setting applies only if you keep the default value
   * of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different value for
   * Coding mode, the service ignores Left only/Right only surround.
   */
  loRoSurroundMixLevel?: number;
  /**
   * Specify a value for the following Dolby AC-4 setting: Left total/Right total center mix.
   * MediaConvert uses this value for downmixing. How the service uses this value depends on the
   * value that you choose for Stereo downmix. Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0,
   * and -infinity. The value -infinity mutes the channel. This setting applies only if you keep the
   * default value of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different
   * value for Coding mode, the service ignores Left total/Right total center.
   */
  ltRtCenterMixLevel?: number;
  /**
   * Specify a value for the following Dolby AC-4 setting: Left total/Right total surround mix.
   * MediaConvert uses this value for downmixing. How the service uses this value depends on the
   * value that you choose for Stereo downmix. Valid values: -1.5, -3.0, -4.5, -6.0, and -infinity.
   * The value -infinity mutes the channel. This setting applies only if you keep the default value
   * of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different value for
   * Coding mode, the service ignores Left total/Right total surround.
   */
  ltRtSurroundMixLevel?: number;
  /** This value is always 48000. It represents the sample rate in Hz. */
  sampleRate?: number;
  /**
   * Choose the preferred stereo downmix method. This setting tells the decoder how to downmix
   * multi-channel audio to stereo during playback.
   */
  stereoDownmix?: StereoDownmix;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ac4SettingsSchema: Schema<Ac4Settings> = s.object<Ac4Settings>(
  {
    bitrate: s.optional(s.int()),
    bitstreamMode: s.optional(s.lazy(() => bitstreamModeAc4SettingsSchema)),
    codingMode: s.optional(s.lazy(() => codingModeAc4SettingsSchema)),
    dynamicRangeCompressionFlatPanelTv: s.optional(s.lazy(() => dynamicRangeCompressionFlatPanelTvSchema)),
    dynamicRangeCompressionHomeTheater: s.optional(s.lazy(() => dynamicRangeCompressionHomeTheaterSchema)),
    dynamicRangeCompressionPortableHeadphones: s.optional(
      s.lazy(() => dynamicRangeCompressionPortableHeadphonesSchema),
    ),
    dynamicRangeCompressionPortableSpeakers: s.optional(
      s.lazy(() => dynamicRangeCompressionPortableSpeakersSchema),
    ),
    loRoCenterMixLevel: s.optional(s.float64()),
    loRoSurroundMixLevel: s.optional(s.float64()),
    ltRtCenterMixLevel: s.optional(s.float64()),
    ltRtSurroundMixLevel: s.optional(s.float64()),
    sampleRate: s.optional(s.int()),
    stereoDownmix: s.optional(s.lazy(() => stereoDownmixSchema)),
    _keysMap: {
      bitrate: "Bitrate",
      bitstreamMode: "BitstreamMode",
      codingMode: "CodingMode",
      dynamicRangeCompressionFlatPanelTv: "DynamicRangeCompressionFlatPanelTv",
      dynamicRangeCompressionHomeTheater: "DynamicRangeCompressionHomeTheater",
      dynamicRangeCompressionPortableHeadphones: "DynamicRangeCompressionPortableHeadphones",
      dynamicRangeCompressionPortableSpeakers: "DynamicRangeCompressionPortableSpeakers",
      loRoCenterMixLevel: "LoRoCenterMixLevel",
      loRoSurroundMixLevel: "LoRoSurroundMixLevel",
      ltRtCenterMixLevel: "LtRtCenterMixLevel",
      ltRtSurroundMixLevel: "LtRtSurroundMixLevel",
      sampleRate: "SampleRate",
      stereoDownmix: "StereoDownmix",
    },
  },
  { additionalProperties: s.json() },
);
