import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rateControlModeMp3SettingsSchema,
  type RateControlModeMp3Settings,
} from "./rate-control-mode-mp3-settings.js";

export type Mp3Settings = {
  /** Specify the average bitrate in bits per second. */
  bitrate?: number;
  /**
   * Specify the number of channels in this output audio track. Choosing Follow input will use the
   * number of channels found in the audio source; choosing Mono gives you 1 output channel;
   * choosing Stereo gives you 2. In the API, valid values are 0, 1, and 2.
   */
  channels?: number;
  /**
   * Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a
   * variable bitrate (VBR).
   */
  rateControlMode?: RateControlModeMp3Settings;
  /** Sample rate in Hz. */
  sampleRate?: number;
  /**
   * Required when you set Bitrate control mode to VBR. Specify the audio quality of this MP3 output
   * from 0 (highest quality) to 9 (lowest quality).
   */
  vbrQuality?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mp3SettingsSchema: Schema<Mp3Settings> = s.object<Mp3Settings>(
  {
    bitrate: s.optional(s.int()),
    channels: s.optional(s.int()),
    rateControlMode: s.optional(s.lazy(() => rateControlModeMp3SettingsSchema)),
    sampleRate: s.optional(s.int()),
    vbrQuality: s.optional(s.int()),
    _keysMap: {
      bitrate: "Bitrate",
      channels: "Channels",
      rateControlMode: "RateControlMode",
      sampleRate: "SampleRate",
      vbrQuality: "VbrQuality",
    },
  },
  { additionalProperties: s.json() },
);
