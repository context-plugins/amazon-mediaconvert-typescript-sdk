import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bitstreamModeEac3AtmosSettingsSchema,
  type BitstreamModeEac3AtmosSettings,
} from "./bitstream-mode-eac3-atmos-settings.js";
import {
  codingModeEac3AtmosSettingsSchema,
  type CodingModeEac3AtmosSettings,
} from "./coding-mode-eac3-atmos-settings.js";
import { dialogueIntelligenceSchema, type DialogueIntelligence } from "./dialogue-intelligence.js";
import { downmixControlSchema, type DownmixControl } from "./downmix-control.js";
import {
  dynamicRangeCompressionLineEac3AtmosSettingsSchema,
  type DynamicRangeCompressionLineEac3AtmosSettings,
} from "./dynamic-range-compression-line-eac3-atmos-settings.js";
import {
  dynamicRangeCompressionRfEac3AtmosSettingsSchema,
  type DynamicRangeCompressionRfEac3AtmosSettings,
} from "./dynamic-range-compression-rf-eac3-atmos-settings.js";
import { dynamicRangeControlSchema, type DynamicRangeControl } from "./dynamic-range-control.js";
import { meteringModeSchema, type MeteringMode } from "./metering-mode.js";
import {
  stereoDownmixEac3AtmosSettingsSchema,
  type StereoDownmixEac3AtmosSettings,
} from "./stereo-downmix-eac3-atmos-settings.js";
import { surroundExModeSchema, type SurroundExMode } from "./surround-ex-mode.js";

export type Eac3AtmosSettings = {
  /**
   * Specify the average bitrate for this output in bits per second. Valid values: 384k, 448k, 576k,
   * 640k, 768k, 1024k Default value: 448k Note that MediaConvert supports 384k only with
   * channel-based immersive (CBI) 7.1.4 and 5.1.4 inputs. For CBI 9.1.6 and other input types,
   * MediaConvert automatically increases your output bitrate to 448k.
   */
  bitrate?: number;
  /**
   * Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information
   * about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).
   */
  bitstreamMode?: BitstreamModeEac3AtmosSettings;
  /** The coding mode for Dolby Digital Plus JOC (Atmos). */
  codingMode?: CodingModeEac3AtmosSettings;
  /** Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis. */
  dialogueIntelligence?: DialogueIntelligence;
  /**
   * Specify whether MediaConvert should use any downmix metadata from your input file. Keep the
   * default value, Custom to provide downmix values in your job settings. Choose Follow source to
   * use the metadata from your input. Related settings--Use these settings to specify your downmix
   * values: Left only/Right only surround, Left total/Right total surround, Left total/Right total
   * center, Left only/Right only center, and Stereo downmix. When you keep Custom for Downmix
   * control and you don't specify values for the related settings, MediaConvert uses default values
   * for those settings.
   */
  downmixControl?: DownmixControl;
  /**
   * Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the
   * metadata in the Dolby stream for the line operating mode. Default value: Film light Related
   * setting: To have MediaConvert use the value you specify here, keep the default value, Custom
   * for the setting Dynamic range control. Otherwise, MediaConvert ignores Dynamic range
   * compression line. For information about the Dolby DRC operating modes and profiles, see the
   * Dynamic Range Control chapter of the Dolby Metadata Guide at
   * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guid
   */
  dynamicRangeCompressionLine?: DynamicRangeCompressionLineEac3AtmosSettings;
  /**
   * Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the
   * metadata in the Dolby stream for the RF operating mode. Default value: Film light Related
   * setting: To have MediaConvert use the value you specify here, keep the default value, Custom
   * for the setting Dynamic range control. Otherwise, MediaConvert ignores Dynamic range
   * compression RF. For information about the Dolby DRC operating modes and profiles, see the
   * Dynamic Range Control chapter of the Dolby Metadata Guide at
   * https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pd
   */
  dynamicRangeCompressionRf?: DynamicRangeCompressionRfEac3AtmosSettings;
  /**
   * Specify whether MediaConvert should use any dynamic range control metadata from your input
   * file. Keep the default value, Custom, to provide dynamic range control values in your job
   * settings. Choose Follow source to use the metadata from your input. Related settings--Use these
   * settings to specify your dynamic range control values: Dynamic range compression line and
   * Dynamic range compression RF. When you keep the value Custom for Dynamic range control and you
   * don't specify values for the related settings, MediaConvert uses default values for those
   * settings.
   */
  dynamicRangeControl?: DynamicRangeControl;
  /**
   * Specify a value for the following Dolby Atmos setting: Left only/Right only center mix (Lo/Ro
   * center). MediaConvert uses this value for downmixing. Default value: -3 dB. Valid values: 3.0,
   * 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends
   * on the value that you choose for Stereo downmix. Related setting: To have MediaConvert use this
   * value, keep the default value, Custom for the setting Downmix control. Otherwise, MediaConvert
   * ignores Left only/Right only center.
   */
  loRoCenterMixLevel?: number;
  /**
   * Specify a value for the following Dolby Atmos setting: Left only/Right only. MediaConvert uses
   * this value for downmixing. Default value: -3 dB. Valid values: -1.5, -3.0, -4.5, -6.0, and -60.
   * The value -60 mutes the channel. Related setting: How the service uses this value depends on
   * the value that you choose for Stereo downmix. Related setting: To have MediaConvert use this
   * value, keep the default value, Custom for the setting Downmix control. Otherwise, MediaConvert
   * ignores Left only/Right only surround.
   */
  loRoSurroundMixLevel?: number;
  /**
   * Specify a value for the following Dolby Atmos setting: Left total/Right total center mix (Lt/Rt
   * center). MediaConvert uses this value for downmixing. Default value: -3 dB Valid values: 3.0,
   * 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends
   * on the value that you choose for Stereo downmix. Related setting: To have MediaConvert use this
   * value, keep the default value, Custom for the setting Downmix control. Otherwise, MediaConvert
   * ignores Left total/Right total center.
   */
  ltRtCenterMixLevel?: number;
  /**
   * Specify a value for the following Dolby Atmos setting: Left total/Right total surround mix
   * (Lt/Rt surround). MediaConvert uses this value for downmixing. Default value: -3 dB Valid
   * values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How
   * the service uses this value depends on the value that you choose for Stereo downmix. Related
   * setting: To have MediaConvert use this value, keep the default value, Custom for the setting
   * Downmix control. Otherwise, the service ignores Left total/Right total surround.
   */
  ltRtSurroundMixLevel?: number;
  /** Choose how the service meters the loudness of your audio. */
  meteringMode?: MeteringMode;
  /** This value is always 48000. It represents the sample rate in Hz. */
  sampleRate?: number;
  /**
   * Specify the percentage of audio content, from 0% to 100%, that must be speech in order for the
   * encoder to use the measured speech loudness as the overall program loudness. Default value: 15%
   */
  speechThreshold?: number;
  /**
   * Choose how the service does stereo downmixing. Default value: Not indicated Related setting: To
   * have MediaConvert use this value, keep the default value, Custom for the setting Downmix
   * control. Otherwise, MediaConvert ignores Stereo downmix.
   */
  stereoDownmix?: StereoDownmixEac3AtmosSettings;
  /**
   * Specify whether your input audio has an additional center rear surround channel matrix encoded
   * into your left and right surround channels.
   */
  surroundExMode?: SurroundExMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eac3AtmosSettingsSchema: Schema<Eac3AtmosSettings> = s.object<Eac3AtmosSettings>(
  {
    bitrate: s.optional(s.int()),
    bitstreamMode: s.optional(s.lazy(() => bitstreamModeEac3AtmosSettingsSchema)),
    codingMode: s.optional(s.lazy(() => codingModeEac3AtmosSettingsSchema)),
    dialogueIntelligence: s.optional(s.lazy(() => dialogueIntelligenceSchema)),
    downmixControl: s.optional(s.lazy(() => downmixControlSchema)),
    dynamicRangeCompressionLine: s.optional(s.lazy(() => dynamicRangeCompressionLineEac3AtmosSettingsSchema)),
    dynamicRangeCompressionRf: s.optional(s.lazy(() => dynamicRangeCompressionRfEac3AtmosSettingsSchema)),
    dynamicRangeControl: s.optional(s.lazy(() => dynamicRangeControlSchema)),
    loRoCenterMixLevel: s.optional(s.float64()),
    loRoSurroundMixLevel: s.optional(s.float64()),
    ltRtCenterMixLevel: s.optional(s.float64()),
    ltRtSurroundMixLevel: s.optional(s.float64()),
    meteringMode: s.optional(s.lazy(() => meteringModeSchema)),
    sampleRate: s.optional(s.int()),
    speechThreshold: s.optional(s.int()),
    stereoDownmix: s.optional(s.lazy(() => stereoDownmixEac3AtmosSettingsSchema)),
    surroundExMode: s.optional(s.lazy(() => surroundExModeSchema)),
    _keysMap: {
      bitrate: "Bitrate",
      bitstreamMode: "BitstreamMode",
      codingMode: "CodingMode",
      dialogueIntelligence: "DialogueIntelligence",
      downmixControl: "DownmixControl",
      dynamicRangeCompressionLine: "DynamicRangeCompressionLine",
      dynamicRangeCompressionRf: "DynamicRangeCompressionRf",
      dynamicRangeControl: "DynamicRangeControl",
      loRoCenterMixLevel: "LoRoCenterMixLevel",
      loRoSurroundMixLevel: "LoRoSurroundMixLevel",
      ltRtCenterMixLevel: "LtRtCenterMixLevel",
      ltRtSurroundMixLevel: "LtRtSurroundMixLevel",
      meteringMode: "MeteringMode",
      sampleRate: "SampleRate",
      speechThreshold: "SpeechThreshold",
      stereoDownmix: "StereoDownmix",
      surroundExMode: "SurroundExMode",
    },
  },
  { additionalProperties: s.json() },
);
