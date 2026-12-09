import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameControlSchema, type FrameControl } from "./frame-control.js";
import { segmentationModeSchema, type SegmentationMode } from "./segmentation-mode.js";
import { videoSelectorModeSchema, type VideoSelectorMode } from "./video-selector-mode.js";

export type PassthroughSettings = {
  /**
   * Choose how MediaConvert handles start and end times for input clipping with video passthrough.
   * Your input video codec must be H.264 or H.265 to use IFRAME. To clip at the nearest IDR-frame:
   * Choose Nearest IDR. If an IDR-frame is not found at the frame that you specify, MediaConvert
   * uses the next compatible IDR-frame. Note that your output may be shorter than your input clip
   * duration. To clip at the nearest I-frame: Choose Nearest I-frame. If an I-frame is not found at
   * the frame that you specify, MediaConvert uses the next compatible I-frame. Note that your
   * output may be shorter than your input
   */
  frameControl?: FrameControl;
  /**
   * Specify how many input GOPs MediaConvert places in each output segment when you set Passthrough
   * segmentation mode to GOP count. For example, if your input has a closed GOP every 1.92 seconds
   * and you specify 2, each output segment is 3.84 seconds. In this mode, output segment duration
   * is determined by your input GOP structure rather than by your configured Segment length or
   * Fragment length, so segment durations are consistent only when your input GOP cadence is
   * constant. Segments at input discontinuities or ad avails may contain fewer GOPs.
   */
  gopsPerSegment?: number;
  /**
   * Choose how MediaConvert determines segment boundaries when you passthrough video to a segmented
   * ABR output (HLS, DASH, or CMAF). This setting applies only to ABR outputs. Keep the default
   * value, Auto, to let MediaConvert choose based on your input: when your input is a segmented HLS
   * or DASH source, MediaConvert reproduces your input's own segment boundaries, with one output
   * segment per input segment; for all other inputs, MediaConvert places boundaries by duration,
   * cutting at the first eligible IDR-frame at or after each configured Segment length or Fragment
   * length target. Choose Duration base
   */
  segmentationMode?: SegmentationMode;
  /**
   * AUTO will select the highest bitrate input in the video selector source. REMUX_ALL will
   * passthrough all the selected streams in the video selector source. When selecting streams from
   * multiple renditions (i.e. using Stream video selector type): REMUX_ALL will only remux all
   * streams selected, and AUTO will use the highest bitrate video stream among the selected streams
   * as source.
   */
  videoSelectorMode?: VideoSelectorMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passthroughSettingsSchema: Schema<PassthroughSettings> = s.object<PassthroughSettings>(
  {
    frameControl: s.optional(s.lazy(() => frameControlSchema)),
    gopsPerSegment: s.optional(s.int()),
    segmentationMode: s.optional(s.lazy(() => segmentationModeSchema)),
    videoSelectorMode: s.optional(s.lazy(() => videoSelectorModeSchema)),
    _keysMap: {
      frameControl: "FrameControl",
      gopsPerSegment: "GopsPerSegment",
      segmentationMode: "SegmentationMode",
      videoSelectorMode: "VideoSelectorMode",
    },
  },
  { additionalProperties: s.json() },
);
