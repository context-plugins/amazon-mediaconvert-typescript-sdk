import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bitstreamModeSchema, type BitstreamMode } from "./bitstream-mode.js";
import { codingModeAc3SettingsSchema, type CodingModeAc3Settings } from "./coding-mode-ac3-settings.js";
import {
  dynamicRangeCompressionLineSchema,
  type DynamicRangeCompressionLine,
} from "./dynamic-range-compression-line.js";
import {
  dynamicRangeCompressionProfileSchema,
  type DynamicRangeCompressionProfile,
} from "./dynamic-range-compression-profile.js";
import {
  dynamicRangeCompressionRfSchema,
  type DynamicRangeCompressionRf,
} from "./dynamic-range-compression-rf.js";
import { lfeFilterSchema, type LfeFilter } from "./lfe-filter.js";
import { metadataControlSchema, type MetadataControl } from "./metadata-control.js";

export type Ac3Settings = {
  /**
   * Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple
   * of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate
   * for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0:
   * Default: 96000. Minimum: 64000. Maximum: 128000. Valid bitrates for coding mode 1/1: Default:
   * 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 2/0: Default: 192000.
   * Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 3/2 with FLE: Default: 384000.
   * Minimum: 384000. Maximum: 64000
   */
  bitrate?: number;
  /**
   * Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information
   * about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).
   */
  bitstreamMode?: BitstreamMode;
  /** Dolby Digital coding mode. Determines number of channels. */
  codingMode?: CodingModeAc3Settings;
  /**
   * Sets the dialnorm for the output. If blank and input audio is Dolby Digital, dialnorm will be
   * passed through.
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
   * When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we
   * recommend that you use the mode-specific settings instead of Dynamic range compression profile.
   * The mode-specific settings are Dynamic range compression profile, line mode and Dynamic range
   * compression profile, RF mode. Note that when you specify values for all three settings,
   * MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you
   * do use this setting instead of the mode-specific settings, choose None to leave out DRC
   * signaling. Keep the default Film standard to
   */
  dynamicRangeCompressionProfile?: DynamicRangeCompressionProfile;
  /**
   * Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when
   * encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting:
   * When you use this setting, MediaConvert ignores any value you provide for Dynamic range
   * compression profile. For information about the Dolby Digital DRC operating modes and profiles,
   * see the Dynamic Range Control chapter of the Dolby Metadata Guide at
   * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.
   */
  dynamicRangeCompressionRf?: DynamicRangeCompressionRf;
  /**
   * Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE
   * coding mode.
   */
  lfeFilter?: LfeFilter;
  /**
   * When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder
   * that supplied this audio data. If audio was not supplied from one of these streams, then the
   * static metadata settings will be used.
   */
  metadataControl?: MetadataControl;
  /** This value is always 48000. It represents the sample rate in Hz. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ac3SettingsSchema: Schema<Ac3Settings> = s.object<Ac3Settings>(
  {
    bitrate: s.optional(s.int()),
    bitstreamMode: s.optional(s.lazy(() => bitstreamModeSchema)),
    codingMode: s.optional(s.lazy(() => codingModeAc3SettingsSchema)),
    dialnorm: s.optional(s.int()),
    dynamicRangeCompressionLine: s.optional(s.lazy(() => dynamicRangeCompressionLineSchema)),
    dynamicRangeCompressionProfile: s.optional(s.lazy(() => dynamicRangeCompressionProfileSchema)),
    dynamicRangeCompressionRf: s.optional(s.lazy(() => dynamicRangeCompressionRfSchema)),
    lfeFilter: s.optional(s.lazy(() => lfeFilterSchema)),
    metadataControl: s.optional(s.lazy(() => metadataControlSchema)),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      bitrate: "Bitrate",
      bitstreamMode: "BitstreamMode",
      codingMode: "CodingMode",
      dialnorm: "Dialnorm",
      dynamicRangeCompressionLine: "DynamicRangeCompressionLine",
      dynamicRangeCompressionProfile: "DynamicRangeCompressionProfile",
      dynamicRangeCompressionRf: "DynamicRangeCompressionRf",
      lfeFilter: "LfeFilter",
      metadataControl: "MetadataControl",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
