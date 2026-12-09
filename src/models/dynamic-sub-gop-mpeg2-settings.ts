import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose Adaptive to improve subjective video quality for high-motion content. This will cause the
 * service to use fewer B-frames (which infer information based on other frames) for high-motion
 * portions of the video and more B-frames for low-motion portions. The maximum number of B-frames
 * is limited by the value you provide for the setting B frames between reference frames.
 */
export const DynamicSubGopMpeg2Settings = {
  Adaptive: "ADAPTIVE",
  Static: "STATIC",
} as const;
export type DynamicSubGopMpeg2Settings =
  | (typeof DynamicSubGopMpeg2Settings)[keyof typeof DynamicSubGopMpeg2Settings]
  | (string & {});

export const dynamicSubGopMpeg2SettingsSchema: EnumSchema<DynamicSubGopMpeg2Settings> =
  s.enumOf<DynamicSubGopMpeg2Settings>(DynamicSubGopMpeg2Settings);
