import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  afdSignalingVideoDescriptionSchema,
  type AfdSignalingVideoDescription,
} from "./afd-signaling-video-description.js";
import { antiAliasSchema, type AntiAlias } from "./anti-alias.js";
import { chromaPositionModeSchema, type ChromaPositionMode } from "./chroma-position-mode.js";
import { colorMetadataSchema, type ColorMetadata } from "./color-metadata.js";
import { dropFrameTimecodeSchema, type DropFrameTimecode } from "./drop-frame-timecode.js";
import { rectangleSchema, type Rectangle } from "./rectangle.js";
import { respondToAfdSchema, type RespondToAfd } from "./respond-to-afd.js";
import { scalingBehaviorSchema, type ScalingBehavior } from "./scaling-behavior.js";
import { timecodeInsertionSchema, type TimecodeInsertion } from "./timecode-insertion.js";
import { timecodeTrackSchema, type TimecodeTrack } from "./timecode-track.js";
import { videoCodecSettingsSchema, type VideoCodecSettings } from "./video-codec-settings.js";
import { videoPreprocessorSchema, type VideoPreprocessor } from "./video-preprocessor.js";

export type VideoDescription = {
  /**
   * This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling to
   * specify whether the service includes AFD values in the output video data and what those values
   * are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input
   * AFD values and instead encode the value specified in the job. * Choose Auto to calculate output
   * AFD values based on the input AFD scaler data.
   */
  afdSignaling?: AfdSignalingVideoDescription;
  /**
   * The anti-alias filter is automatically applied to all outputs. The service no longer accepts
   * the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the
   * setting.
   */
  antiAlias?: AntiAlias;
  /**
   * Specify the chroma sample positioning metadata for your H.264 or H.265 output. To have
   * MediaConvert automatically determine chroma positioning: We recommend that you keep the default
   * value, Auto. To specify center positioning: Choose Force center. To specify top left
   * positioning: Choose Force top left.
   */
  chromaPositionMode?: ChromaPositionMode;
  codecSettings?: VideoCodecSettings;
  /**
   * Choose Insert for this setting to include color metadata in this output. Choose Ignore to
   * exclude color metadata from this output. If you don't specify a value, the service sets this to
   * Insert by default.
   */
  colorMetadata?: ColorMetadata;
  crop?: Rectangle;
  /**
   * Applies only to 29.97 fps outputs. When this feature is enabled, the service will use
   * drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system
   * will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion or
   * Timecode track is enabled.
   */
  dropFrameTimecode?: DropFrameTimecode;
  /**
   * Applies only if you set AFD Signaling to Fixed. Use Fixed to specify a four-bit AFD value which
   * the service will write on all frames of this video output.
   */
  fixedAfd?: number;
  /**
   * Use Height to define the video resolution height, in pixels, for this output. To use the same
   * resolution as your input: Leave both Width and Height blank. To evenly scale from your input
   * resolution: Leave Height blank and enter a value for Width. For example, if your input is
   * 1920x1080 and you set Width to 1280, your output will be 1280x720.
   */
  height?: number;
  position?: Rectangle;
  /**
   * Use Respond to AFD to specify how the service changes the video itself in response to AFD
   * values in the input. * Choose Respond to clip the input video frame according to the AFD value,
   * input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include
   * the input AFD values. Do not choose this when AfdSignaling is set to NONE. A preferred
   * implementation of this workflow is to set RespondToAfd to and set AfdSignaling to AUTO. *
   * Choose None to remove all input AFD values from this output.
   */
  respondToAfd?: RespondToAfd;
  /**
   * Specify the video Scaling behavior when your output has a different resolution than your input.
   * For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-scaling.html
   * Select Smart Cropping using Elemental Inference as your scaling behavior to have Elemental
   * Inference automatically crop your video. Smart Crop requires a vertical output aspect ratio
   * (1:1 is the widest aspect ratio supported).
   */
  scalingBehavior?: ScalingBehavior;
  /**
   * Use Sharpness setting to specify the strength of anti-aliasing. This setting changes the width
   * of the anti-alias filter kernel used for scaling. Sharpness only applies if your output
   * resolution is different from your input resolution. 0 is the softest setting, 100 the sharpest,
   * and 50 recommended for most content.
   */
  sharpness?: number;
  /**
   * Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when
   * the input frame rate is identical to the output frame rate. To include timecodes in this
   * output, set Timecode insertion to PIC_TIMING_SEI. To leave them out, set it to DISABLED.
   * Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any
   * embedded timecodes from the input. If none are present, the service will set the timecode for
   * the first output frame to zero. To change this default behavior, adjust the settings under
   * Timecode configuration. In the console, these sett
   */
  timecodeInsertion?: TimecodeInsertion;
  /**
   * To include a timecode track in your MP4 output: Choose Enabled. MediaConvert writes the
   * timecode track in the Null Media Header box (NMHD), without any timecode text formatting
   * information. You can also specify dropframe or non-dropframe timecode under the Drop Frame
   * Timecode setting. To not include a timecode track: Keep the default value, Disabled.
   */
  timecodeTrack?: TimecodeTrack;
  videoPreprocessors?: VideoPreprocessor;
  /**
   * Use Width to define the video resolution width, in pixels, for this output. To use the same
   * resolution as your input: Leave both Width and Height blank. To evenly scale from your input
   * resolution: Leave Width blank and enter a value for Height. For example, if your input is
   * 1920x1080 and you set Height to 720, your output will be 1280x720.
   */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoDescriptionSchema: Schema<VideoDescription> = s.object<VideoDescription>(
  {
    afdSignaling: s.optional(s.lazy(() => afdSignalingVideoDescriptionSchema)),
    antiAlias: s.optional(s.lazy(() => antiAliasSchema)),
    chromaPositionMode: s.optional(s.lazy(() => chromaPositionModeSchema)),
    codecSettings: s.optional(s.lazy(() => videoCodecSettingsSchema)),
    colorMetadata: s.optional(s.lazy(() => colorMetadataSchema)),
    crop: s.optional(s.lazy(() => rectangleSchema)),
    dropFrameTimecode: s.optional(s.lazy(() => dropFrameTimecodeSchema)),
    fixedAfd: s.optional(s.int()),
    height: s.optional(s.int()),
    position: s.optional(s.lazy(() => rectangleSchema)),
    respondToAfd: s.optional(s.lazy(() => respondToAfdSchema)),
    scalingBehavior: s.optional(s.lazy(() => scalingBehaviorSchema)),
    sharpness: s.optional(s.int()),
    timecodeInsertion: s.optional(s.lazy(() => timecodeInsertionSchema)),
    timecodeTrack: s.optional(s.lazy(() => timecodeTrackSchema)),
    videoPreprocessors: s.optional(s.lazy(() => videoPreprocessorSchema)),
    width: s.optional(s.int()),
    _keysMap: {
      afdSignaling: "AfdSignaling",
      antiAlias: "AntiAlias",
      chromaPositionMode: "ChromaPositionMode",
      codecSettings: "CodecSettings",
      colorMetadata: "ColorMetadata",
      crop: "Crop",
      dropFrameTimecode: "DropFrameTimecode",
      fixedAfd: "FixedAfd",
      height: "Height",
      position: "Position",
      respondToAfd: "RespondToAfd",
      scalingBehavior: "ScalingBehavior",
      sharpness: "Sharpness",
      timecodeInsertion: "TimecodeInsertion",
      timecodeTrack: "TimecodeTrack",
      videoPreprocessors: "VideoPreprocessors",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
