import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type WavSettings = {
  /** Specify Bit depth, in bits per sample, to choose the encoding quality for this audio track. */
  bitDepth?: number;
  /**
   * Specify the number of channels in this output audio track. Valid values are 0, 1, and even
   * numbers up to 64. Choose 0 to follow the number of channels from your input audio. Otherwise,
   * manually choose from 1, 2, 4, 6, and so on, up to 64.
   */
  channels?: number;
  /**
   * Specify the file format for your wave audio output. To use a RIFF wave format: Keep the default
   * value, RIFF. If your output audio is likely to exceed 4GB in file size, or if you otherwise
   * need the extended support of the RF64 format: Choose RF64. If your player only supports the
   * extensible wave format: Choose Extensible.
   */
  format?: Format;
  /** Sample rate in Hz. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wavSettingsSchema: Schema<WavSettings> = s.object<WavSettings>(
  {
    bitDepth: s.optional(s.int()),
    channels: s.optional(s.int()),
    format: s.optional(s.lazy(() => formatSchema)),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      bitDepth: "BitDepth",
      channels: "Channels",
      format: "Format",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
