import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to allow the number of B-frames in your output GOP structure to vary or not
 * depending on your input video content. To improve the subjective video quality of your output
 * that has high-motion content: Leave blank or keep the default value Adaptive. MediaConvert will
 * use fewer B-frames for high-motion video content than low-motion content. The maximum number of
 * B- frames is limited by the value that you choose for B-frames between reference frames. To use
 * the same number B-frames for all types of content: Choose Static.
 */
export const DynamicSubGop = {
  Adaptive: "ADAPTIVE",
  Static: "STATIC",
} as const;
export type DynamicSubGop = (typeof DynamicSubGop)[keyof typeof DynamicSubGop] | (string & {});

export const dynamicSubGopSchema: EnumSchema<DynamicSubGop> = s.enumOf<DynamicSubGop>(DynamicSubGop);
