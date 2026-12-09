import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable this setting to insert I-frames at scene changes that the service automatically detects.
 * This improves video quality and is enabled by default.
 */
export const SceneChangeDetectMpeg2Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SceneChangeDetectMpeg2Settings =
  | (typeof SceneChangeDetectMpeg2Settings)[keyof typeof SceneChangeDetectMpeg2Settings]
  | (string & {});

export const sceneChangeDetectMpeg2SettingsSchema: EnumSchema<SceneChangeDetectMpeg2Settings> =
  s.enumOf<SceneChangeDetectMpeg2Settings>(SceneChangeDetectMpeg2Settings);
