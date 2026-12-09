import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Use this setting to have the service insert I-frames at scene changes that it
 * automatically detects. For AV1, scene change detection is disabled by default. Choose Enabled to
 * insert I-frames at detected scene changes, which can improve video quality. If this output uses
 * QVBR, you can instead choose Transition detection for further video quality improvement. For more
 * information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.
 */
export const SceneChangeDetect = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  TransitionDetection: "TRANSITION_DETECTION",
} as const;
export type SceneChangeDetect = (typeof SceneChangeDetect)[keyof typeof SceneChangeDetect] | (string & {});

export const sceneChangeDetectSchema: EnumSchema<SceneChangeDetect> =
  s.enumOf<SceneChangeDetect>(SceneChangeDetect);
