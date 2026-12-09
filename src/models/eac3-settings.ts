import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attenuationControlSchema, type AttenuationControl } from "./attenuation-control.js";
import {
  bitstreamModeEac3SettingsSchema,
  type BitstreamModeEac3Settings,
} from "./bitstream-mode-eac3-settings.js";
import { codingModeEac3SettingsSchema, type CodingModeEac3Settings } from "./coding-mode-eac3-settings.js";
import { dcFilterSchema, type DcFilter } from "./dc-filter.js";
import {
  dynamicRangeCompressionLineSchema,
  type DynamicRangeCompressionLine,
} from "./dynamic-range-compression-line.js";
import {
  dynamicRangeCompressionRfSchema,
  type DynamicRangeCompressionRf,
} from "./dynamic-range-compression-rf.js";
import { lfeControlSchema, type LfeControl } from "./lfe-control.js";
import { lfeFilterSchema, type LfeFilter } from "./lfe-filter.js";
import { metadataControlSchema, type MetadataControl } from "./metadata-control.js";
import {
  passthroughControlEac3SettingsSchema,
  type PassthroughControlEac3Settings,
} from "./passthrough-control-eac3-settings.js";
import { phaseControlSchema, type PhaseControl } from "./phase-control.js";
import {
  stereoDownmixEac3SettingsSchema,
  type StereoDownmixEac3Settings,
} from "./stereo-downmix-eac3-settings.js";
import {
  surroundExModeEac3SettingsSchema,
  type SurroundExModeEac3Settings,
} from "./surround-ex-mode-eac3-settings.js";
import { surroundModeSchema, type SurroundMode } from "./surround-mode.js";

export type Eac3Settings = {
  /**
   * If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for
   * 3/2 coding mode.
   */
  attenuationControl?: AttenuationControl;
  /**
   * Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple
   * of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate
   * for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0:
   * Default: 96000. Minimum: 32000. Maximum: 3024000. Valid bitrates for coding mode 2/0: Default:
   * 192000. Minimum: 96000. Maximum: 3024000. Valid bitrates for coding mode 3/2: Default: 384000.
   * Minimum: 192000. Maximum: 3024000.
   */
  bitrate?: number;
  /**
   * Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information
   * about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).
   */
  bitstreamMode?: BitstreamModeEac3Settings;
  /** Dolby Digital Plus coding mode. Determines number of channels. */
  codingMode?: CodingModeEac3Settings;
  /** Activates a DC highpass filter for all input channels. */
  dcFilter?: DcFilter;
  /**
   * Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will
   * be passed through.
   */
  dialnorm?: number;
  /**
   * Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when
   * encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting:
   * When you use this setting, MediaConvert ignores any value you provide for Dynamic range
   * compression profile. For information about the Dolby Digital DRC operating modes and profiles,
   * see the Dynamic Range Control chapter of the Dolby Metadata Guide at
   * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.
   */
  dynamicRangeCompressionLine?: DynamicRangeCompressionLine;
  /**
   * Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when
   * encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting:
   * When you use this setting, MediaConvert ignores any value you provide for Dynamic range
   * compression profile. For information about the Dolby Digital DRC operating modes and profiles,
   * see the Dynamic Range Control chapter of the Dolby Metadata Guide at
   * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.
   */
  dynamicRangeCompressionRf?: DynamicRangeCompressionRf;
  /** When encoding 3/2 audio, controls whether the LFE channel is enabled */
  lfeControl?: LfeControl;
  /**
   * Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE
   * coding mode.
   */
  lfeFilter?: LfeFilter;
  /**
   * Specify a value for the following Dolby Digital Plus setting: Left only/Right only center mix.
   * MediaConvert uses this value for downmixing. How the service uses this value depends on the
   * value that you choose for Stereo downmix. Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0,
   * and -60. The value -60 mutes the channel. This setting applies only if you keep the default
   * value of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different value for
   * Coding mode, the service ignores Left only/Right only center.
   */
  loRoCenterMixLevel?: number;
  /**
   * Specify a value for the following Dolby Digital Plus setting: Left only/Right only.
   * MediaConvert uses this value for downmixing. How the service uses this value depends on the
   * value that you choose for Stereo downmix. Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The
   * value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 -
   * L, R, C, Ls, Rs for the setting Coding mode. If you choose a different value for Coding mode,
   * the service ignores Left only/Right only surround.
   */
  loRoSurroundMixLevel?: number;
  /**
   * Specify a value for the following Dolby Digital Plus setting: Left total/Right total center
   * mix. MediaConvert uses this value for downmixing. How the service uses this value depends on
   * the value that you choose for Stereo downmix. Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5,
   * -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the
   * default value of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different
   * value for Coding mode, the service ignores Left total/Right total center.
   */
  ltRtCenterMixLevel?: number;
  /**
   * Specify a value for the following Dolby Digital Plus setting: Left total/Right total surround
   * mix. MediaConvert uses this value for downmixing. How the service uses this value depends on
   * the value that you choose for Stereo downmix. Valid values: -1.5, -3.0, -4.5, -6.0, and -60.
   * The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2
   * - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different value for Coding mode,
   * the service ignores Left total/Right total surround.
   */
  ltRtSurroundMixLevel?: number;
  /**
   * When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder
   * that supplied this audio data. If audio was not supplied from one of these streams, then the
   * static metadata settings will be used.
   */
  metadataControl?: MetadataControl;
  /**
   * When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the
   * input. this detection is dynamic over the life of the transcode. Inputs that alternate between
   * DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between
   * passthrough and encoding.
   */
  passthroughControl?: PassthroughControlEac3Settings;
  /**
   * Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding
   * mode.
   */
  phaseControl?: PhaseControl;
  /** This value is always 48000. It represents the sample rate in Hz. */
  sampleRate?: number;
  /**
   * Choose how the service does stereo downmixing. This setting only applies if you keep the
   * default value of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different
   * value for Coding mode, the service ignores Stereo downmix.
   */
  stereoDownmix?: StereoDownmixEac3Settings;
  /**
   * When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded
   * into the left and right surround channels.
   */
  surroundExMode?: SurroundExModeEac3Settings;
  /**
   * When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.
   */
  surroundMode?: SurroundMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eac3SettingsSchema: Schema<Eac3Settings> = s.object<Eac3Settings>(
  {
    attenuationControl: s.optional(s.lazy(() => attenuationControlSchema)),
    bitrate: s.optional(s.int()),
    bitstreamMode: s.optional(s.lazy(() => bitstreamModeEac3SettingsSchema)),
    codingMode: s.optional(s.lazy(() => codingModeEac3SettingsSchema)),
    dcFilter: s.optional(s.lazy(() => dcFilterSchema)),
    dialnorm: s.optional(s.int()),
    dynamicRangeCompressionLine: s.optional(s.lazy(() => dynamicRangeCompressionLineSchema)),
    dynamicRangeCompressionRf: s.optional(s.lazy(() => dynamicRangeCompressionRfSchema)),
    lfeControl: s.optional(s.lazy(() => lfeControlSchema)),
    lfeFilter: s.optional(s.lazy(() => lfeFilterSchema)),
    loRoCenterMixLevel: s.optional(s.float64()),
    loRoSurroundMixLevel: s.optional(s.float64()),
    ltRtCenterMixLevel: s.optional(s.float64()),
    ltRtSurroundMixLevel: s.optional(s.float64()),
    metadataControl: s.optional(s.lazy(() => metadataControlSchema)),
    passthroughControl: s.optional(s.lazy(() => passthroughControlEac3SettingsSchema)),
    phaseControl: s.optional(s.lazy(() => phaseControlSchema)),
    sampleRate: s.optional(s.int()),
    stereoDownmix: s.optional(s.lazy(() => stereoDownmixEac3SettingsSchema)),
    surroundExMode: s.optional(s.lazy(() => surroundExModeEac3SettingsSchema)),
    surroundMode: s.optional(s.lazy(() => surroundModeSchema)),
    _keysMap: {
      attenuationControl: "AttenuationControl",
      bitrate: "Bitrate",
      bitstreamMode: "BitstreamMode",
      codingMode: "CodingMode",
      dcFilter: "DcFilter",
      dialnorm: "Dialnorm",
      dynamicRangeCompressionLine: "DynamicRangeCompressionLine",
      dynamicRangeCompressionRf: "DynamicRangeCompressionRf",
      lfeControl: "LfeControl",
      lfeFilter: "LfeFilter",
      loRoCenterMixLevel: "LoRoCenterMixLevel",
      loRoSurroundMixLevel: "LoRoSurroundMixLevel",
      ltRtCenterMixLevel: "LtRtCenterMixLevel",
      ltRtSurroundMixLevel: "LtRtSurroundMixLevel",
      metadataControl: "MetadataControl",
      passthroughControl: "PassthroughControl",
      phaseControl: "PhaseControl",
      sampleRate: "SampleRate",
      stereoDownmix: "StereoDownmix",
      surroundExMode: "SurroundExMode",
      surroundMode: "SurroundMode",
    },
  },
  { additionalProperties: s.json() },
);
