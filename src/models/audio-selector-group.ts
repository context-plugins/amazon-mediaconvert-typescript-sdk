import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioSelectorGroup = {
  /**
   * Name of an Audio Selector within the same input to include in the group. Audio selector names
   * are standardized, based on their order within the input (e.g., "Audio Selector 1"). The audio
   * selector name parameter can be repeated to add any number of audio selectors to the group.
   */
  audioSelectorNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSelectorGroupSchema: Schema<AudioSelectorGroup> = s.object<AudioSelectorGroup>(
  {
    audioSelectorNames: s.optional(s.array(s.string())),
    _keysMap: {
      audioSelectorNames: "AudioSelectorNames",
    },
  },
  { additionalProperties: s.json() },
);
