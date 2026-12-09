import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputChannelMappingSchema, type OutputChannelMapping } from "./output-channel-mapping.js";

export type ChannelMapping = {
  /**
   * In your JSON job specification, include one child of OutputChannels for each audio channel that
   * you want in your output. Each child should contain one instance of InputChannels or
   * InputChannelsFineTune.
   */
  outputChannels?: OutputChannelMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelMappingSchema: Schema<ChannelMapping> = s.object<ChannelMapping>(
  {
    outputChannels: s.optional(s.array(s.lazy(() => outputChannelMappingSchema))),
    _keysMap: {
      outputChannels: "OutputChannels",
    },
  },
  { additionalProperties: s.json() },
);
