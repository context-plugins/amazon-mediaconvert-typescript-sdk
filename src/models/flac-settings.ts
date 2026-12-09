import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlacSettings = {
  /**
   * Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio
   * track.
   */
  bitDepth?: number;
  /**
   * Specify the number of channels in this output audio track. Valid values are 0, 1, and even
   * numbers up to 8. Choose 0 to follow the number of channels from your input audio. Otherwise,
   * manually choose from 1, 2, 4, 6, and 8.
   */
  channels?: number;
  /** Sample rate in Hz. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flacSettingsSchema: Schema<FlacSettings> = s.object<FlacSettings>(
  {
    bitDepth: s.optional(s.int()),
    channels: s.optional(s.int()),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      bitDepth: "BitDepth",
      channels: "Channels",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
