import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the scan line type for the output. Keep the default value, Progressive to create a
 * progressive output, regardless of the scan type of your input. Use Top field first or Bottom
 * field first to create an output that's interlaced with the same field polarity throughout. Use
 * Follow, default top or Follow, default bottom to produce outputs with the same field polarity as
 * the source. For jobs that have multiple inputs, the output field polarity might change over the
 * course of the output. Follow behavior depends on the input scan type. If the source is
 * interlaced, the output will be interlaced
 */
export const InterlaceMode = {
  Progressive: "PROGRESSIVE",
  TopField: "TOP_FIELD",
  BottomField: "BOTTOM_FIELD",
  FollowTopField: "FOLLOW_TOP_FIELD",
  FollowBottomField: "FOLLOW_BOTTOM_FIELD",
} as const;
export type InterlaceMode = (typeof InterlaceMode)[keyof typeof InterlaceMode] | (string & {});

export const interlaceModeSchema: EnumSchema<InterlaceMode> = s.enumOf<InterlaceMode>(InterlaceMode);
