import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpusSettings = {
  /**
   * Optional. Specify the average bitrate in bits per second. Valid values are multiples of 8000,
   * from 32000 through 192000. The default value is 96000, which we recommend for quality and
   * bandwidth.
   */
  bitrate?: number;
  /**
   * Specify the number of channels in this output audio track. Choosing Follow input will use the
   * number of channels found in the audio source; choosing Mono gives you 1 output channel;
   * choosing Stereo gives you 2. In the API, valid values are 0, 1, and 2.
   */
  channels?: number;
  /**
   * Optional. Sample rate in Hz. Valid values are 16000, 24000, and 48000. The default value is
   * 48000.
   */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opusSettingsSchema: Schema<OpusSettings> = s.object<OpusSettings>(
  {
    bitrate: s.optional(s.int()),
    channels: s.optional(s.int()),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      bitrate: "Bitrate",
      channels: "Channels",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
