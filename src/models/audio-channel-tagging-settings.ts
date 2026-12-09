import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelTagAudioChannelTaggingSettingsSchema,
  type ChannelTagAudioChannelTaggingSettings,
} from "./channel-tag-audio-channel-tagging-settings.js";
import { channelTagSchema, type ChannelTag } from "./channel-tag.js";

export type AudioChannelTaggingSettings = {
  /**
   * Specify the QuickTime audio channel layout tags for the audio channels in this audio track.
   * Enter channel layout tags in the same order as your output's audio channel order. For example,
   * if your output audio track has a left and a right channel, enter Left (L) for the first channel
   * and Right (R) for the second. If your output has multiple single-channel audio tracks, enter a
   * single channel layout tag for each track.
   */
  channelTag?: ChannelTag;
  /**
   * Specify the QuickTime audio channel layout tags for the audio channels in this audio track.
   * Enter channel layout tags in the same order as your output's audio channel order. For example,
   * if your output audio track has a left and a right channel, enter Left (L) for the first channel
   * and Right (R) for the second. If your output has multiple single-channel audio tracks, enter a
   * single channel layout tag for each track.
   */
  channelTags?: ChannelTagAudioChannelTaggingSettings[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioChannelTaggingSettingsSchema: Schema<AudioChannelTaggingSettings> =
  s.object<AudioChannelTaggingSettings>(
    {
      channelTag: s.optional(s.lazy(() => channelTagSchema)),
      channelTags: s.optional(s.array(s.lazy(() => channelTagAudioChannelTaggingSettingsSchema))),
      _keysMap: {
        channelTag: "ChannelTag",
        channelTags: "ChannelTags",
      },
    },
    { additionalProperties: s.json() },
  );
