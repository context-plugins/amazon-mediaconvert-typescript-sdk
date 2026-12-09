import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioSelectorSchema, type AudioSelector } from "./audio-selector.js";
import {
  timecodeSourceVideoOverlayInputSchema,
  type TimecodeSourceVideoOverlayInput,
} from "./timecode-source-video-overlay-input.js";
import {
  videoOverlayInputClippingSchema,
  type VideoOverlayInputClipping,
} from "./video-overlay-input-clipping.js";

export type VideoOverlayInput = {
  /**
   * Use Audio selectors to specify audio to use during your Video overlay. You can use multiple
   * Audio selectors per Video overlay. When you include an Audio selector within a Video overlay,
   * MediaConvert mutes any Audio selectors with the same name from the underlying input. For
   * example, if your underlying input has Audio selector 1 and Audio selector 2, and your Video
   * overlay only has Audio selector 1, then MediaConvert replaces all audio for Audio selector 1
   * during the Video overlay. To replace all audio for all Audio selectors from the underlying
   * input by using a single Audio selector in your ov
   */
  audioSelectors?: Record<string, AudioSelector>;
  /**
   * Specify the input file S3, HTTP, or HTTPS URL for your video overlay. To specify one or more
   * Transitions for your base input video instead: Leave blank.
   */
  fileInput?: string;
  /**
   * Specify one or more clips to use from your video overlay. When you include an input clip, you
   * must also specify its start timecode, end timecode, or both start and end timecode.
   */
  inputClippings?: VideoOverlayInputClipping[];
  /**
   * Specify the timecode source for your video overlay input clips. To use the timecode present in
   * your video overlay: Choose Embedded. To use a zerobased timecode: Choose Start at 0. To choose
   * a timecode: Choose Specified start. When you do, enter the starting timecode in Start timecode.
   * If you don't specify a value for Timecode source, MediaConvert uses Embedded by default.
   */
  timecodeSource?: TimecodeSourceVideoOverlayInput;
  /**
   * Specify the starting timecode for this video overlay. To use this setting, you must set
   * Timecode source to Specified start.
   */
  timecodeStart?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoOverlayInputSchema: Schema<VideoOverlayInput> = s.object<VideoOverlayInput>(
  {
    audioSelectors: s.optional(
      s.record(
        s.string(),
        s.lazy(() => audioSelectorSchema),
      ),
    ),
    fileInput: s.optional(s.string()),
    inputClippings: s.optional(s.array(s.lazy(() => videoOverlayInputClippingSchema))),
    timecodeSource: s.optional(s.lazy(() => timecodeSourceVideoOverlayInputSchema)),
    timecodeStart: s.optional(s.string()),
    _keysMap: {
      audioSelectors: "AudioSelectors",
      fileInput: "FileInput",
      inputClippings: "InputClippings",
      timecodeSource: "TimecodeSource",
      timecodeStart: "TimecodeStart",
    },
  },
  { additionalProperties: s.json() },
);
