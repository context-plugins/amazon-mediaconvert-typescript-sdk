import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputChannelMapping = {
  /** Use this setting to specify your remix values when they are integers, such as -10, 0, or 4. */
  inputChannels?: number[];
  /**
   * Use this setting to specify your remix values when they have a decimal component, such as
   * -10.312, 0.08, or 4.9. MediaConvert rounds your remixing values to the nearest thousandth.
   */
  inputChannelsFineTune?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputChannelMappingSchema: Schema<OutputChannelMapping> = s.object<OutputChannelMapping>(
  {
    inputChannels: s.optional(s.array(s.int())),
    inputChannelsFineTune: s.optional(s.array(s.float64())),
    _keysMap: {
      inputChannels: "InputChannels",
      inputChannelsFineTune: "InputChannelsFineTune",
    },
  },
  { additionalProperties: s.json() },
);
