import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDescriptionSchema, type AudioDescription } from "./audio-description.js";
import { captionDescriptionSchema, type CaptionDescription } from "./caption-description.js";
import { containerSettingsSchema, type ContainerSettings } from "./container-settings.js";
import { outputSettingsSchema, type OutputSettings } from "./output-settings.js";
import { videoDescriptionSchema, type VideoDescription } from "./video-description.js";

export type Output = {
  /**
   * Contains groups of audio encoding settings organized by audio codec. Include one instance of
   * per output. Can contain multiple groups of encoding settings.
   */
  audioDescriptions?: AudioDescription[];
  /**
   * Contains groups of captions settings. For each output that has captions, include one instance
   * of CaptionDescriptions. Can contain multiple groups of captions settings.
   */
  captionDescriptions?: CaptionDescription[];
  containerSettings?: ContainerSettings;
  /**
   * Use Extension to specify the file extension for outputs in File output groups. If you do not
   * specify a value, the service will use default extensions by container type as follows * MPEG-2
   * transport stream, m2ts * Quicktime, mov * MXF container, mxf * MPEG-4 container, mp4 * WebM
   * container, webm * Animated GIF container, gif * No Container, the service will use codec
   * extensions (e.g. AAC, H265, H265, AC3)
   */
  extension?: string;
  /**
   * Use Name modifier to have the service add a string to the end of each output filename. You
   * specify the base filename as part of your destination URI. When you create multiple outputs in
   * the same output group, Name modifier is required. Name modifier also accepts format
   * identifiers. For DASH ISO outputs, if you use the format identifiers $Number$ or $Time$ in one
   * output, you must use them in the same way in all outputs of the output group.
   */
  nameModifier?: string;
  outputSettings?: OutputSettings;
  /**
   * Use Preset to specify a preset for your transcoding settings. Provide the system or custom
   * preset name. You can specify either Preset or Container settings, but not both.
   */
  preset?: string;
  videoDescription?: VideoDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSchema: Schema<Output> = s.object<Output>(
  {
    audioDescriptions: s.optional(s.array(s.lazy(() => audioDescriptionSchema))),
    captionDescriptions: s.optional(s.array(s.lazy(() => captionDescriptionSchema))),
    containerSettings: s.optional(s.lazy(() => containerSettingsSchema)),
    extension: s.optional(s.string()),
    nameModifier: s.optional(s.string()),
    outputSettings: s.optional(s.lazy(() => outputSettingsSchema)),
    preset: s.optional(s.string()),
    videoDescription: s.optional(s.lazy(() => videoDescriptionSchema)),
    _keysMap: {
      audioDescriptions: "AudioDescriptions",
      captionDescriptions: "CaptionDescriptions",
      containerSettings: "ContainerSettings",
      extension: "Extension",
      nameModifier: "NameModifier",
      outputSettings: "OutputSettings",
      preset: "Preset",
      videoDescription: "VideoDescription",
    },
  },
  { additionalProperties: s.json() },
);
