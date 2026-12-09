import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this
 * setting to create separate Key and Fill outputs. In each output, specify which part of the input
 * MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel
 * and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to
 * the luma channel of your outputs.
 */
export const AlphaBehavior = {
  Discard: "DISCARD",
  RemapToLuma: "REMAP_TO_LUMA",
} as const;
export type AlphaBehavior = (typeof AlphaBehavior)[keyof typeof AlphaBehavior] | (string & {});

export const alphaBehaviorSchema: EnumSchema<AlphaBehavior> = s.enumOf<AlphaBehavior>(AlphaBehavior);
