import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable this setting to insert I-frames at scene changes that the service automatically detects.
 * This improves video quality and is enabled by default. If this output uses QVBR, choose
 * Transition detection for further video quality improvement. For more information about QVBR, see
 * https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.
 */
export const SceneChangeDetectVariantLdgkdk = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  TransitionDetection: "TRANSITION_DETECTION",
} as const;
export type SceneChangeDetectVariantLdgkdk =
  | (typeof SceneChangeDetectVariantLdgkdk)[keyof typeof SceneChangeDetectVariantLdgkdk]
  | (string & {});

export const sceneChangeDetectVariantLdgkdkSchema: EnumSchema<SceneChangeDetectVariantLdgkdk> =
  s.enumOf<SceneChangeDetectVariantLdgkdk>(SceneChangeDetectVariantLdgkdk);
