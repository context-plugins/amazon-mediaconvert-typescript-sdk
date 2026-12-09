import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelMappingSchema, type ChannelMapping } from "./channel-mapping.js";

export type RemixSettings = {
  /**
   * Optionally specify the channel in your input that contains your audio description audio signal.
   * MediaConvert mixes your audio signal across all output channels, while reducing their volume
   * according to your data stream. When you specify an audio description audio channel, you must
   * also specify an audio description data channel. For more information about audio description
   * signals, see the BBC WHP 198 and 051 white papers.
   */
  audioDescriptionAudioChannel?: number;
  /**
   * Optionally specify the channel in your input that contains your audio description data stream.
   * MediaConvert mixes your audio signal across all output channels, while reducing their volume
   * according to your data stream. When you specify an audio description data channel, you must
   * also specify an audio description audio channel. For more information about audio description
   * signals, see the BBC WHP 198 and 051 white papers.
   */
  audioDescriptionDataChannel?: number;
  channelMapping?: ChannelMapping;
  /**
   * Specify the number of audio channels from your input that you want to use in your output. With
   * remixing, you might combine or split the data in these channels, so the number of channels in
   * your final output might be different. If you are doing both input channel mapping and output
   * channel mapping, the number of output channels in your input mapping must be the same as the
   * number of input channels in your output mapping.
   */
  channelsIn?: number;
  /**
   * Specify the number of channels in this output after remixing. Valid values: 1, 2, 4, 6, 8...
   * 64. (1 and even numbers to 64.) If you are doing both input channel mapping and output channel
   * mapping, the number of output channels in your input mapping must be the same as the number of
   * input channels in your output mapping.
   */
  channelsOut?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remixSettingsSchema: Schema<RemixSettings> = s.object<RemixSettings>(
  {
    audioDescriptionAudioChannel: s.optional(s.int()),
    audioDescriptionDataChannel: s.optional(s.int()),
    channelMapping: s.optional(s.lazy(() => channelMappingSchema)),
    channelsIn: s.optional(s.int()),
    channelsOut: s.optional(s.int()),
    _keysMap: {
      audioDescriptionAudioChannel: "AudioDescriptionAudioChannel",
      audioDescriptionDataChannel: "AudioDescriptionDataChannel",
      channelMapping: "ChannelMapping",
      channelsIn: "ChannelsIn",
      channelsOut: "ChannelsOut",
    },
  },
  { additionalProperties: s.json() },
);
