import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDescriptionSchema, type AudioDescription } from "./audio-description.js";
import {
  captionDescriptionPresetSchema,
  type CaptionDescriptionPreset,
} from "./caption-description-preset.js";
import { containerSettingsSchema, type ContainerSettings } from "./container-settings.js";
import { videoDescriptionSchema, type VideoDescription } from "./video-description.js";

export type PresetSettings = {
  /**
   * Contains groups of audio encoding settings organized by audio codec. Include one instance of
   * per output. Can contain multiple groups of encoding settings.
   */
  audioDescriptions?: AudioDescription[];
  /**
   * This object holds groups of settings related to captions for one output. For each output that
   * has captions, include one instance of CaptionDescriptions.
   */
  captionDescriptions?: CaptionDescriptionPreset[];
  containerSettings?: ContainerSettings;
  videoDescription?: VideoDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presetSettingsSchema: Schema<PresetSettings> = s.object<PresetSettings>(
  {
    audioDescriptions: s.optional(s.array(s.lazy(() => audioDescriptionSchema))),
    captionDescriptions: s.optional(s.array(s.lazy(() => captionDescriptionPresetSchema))),
    containerSettings: s.optional(s.lazy(() => containerSettingsSchema)),
    videoDescription: s.optional(s.lazy(() => videoDescriptionSchema)),
    _keysMap: {
      audioDescriptions: "AudioDescriptions",
      captionDescriptions: "CaptionDescriptions",
      containerSettings: "ContainerSettings",
      videoDescription: "VideoDescription",
    },
  },
  { additionalProperties: s.json() },
);
