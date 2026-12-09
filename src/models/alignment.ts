import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the alignment of your captions. If no explicit x_position is provided, setting alignment
 * to centered will placethe captions at the bottom center of the output. Similarly, setting a left
 * alignment willalign captions to the bottom left of the output. If x and y positions are given in
 * conjunction with the alignment parameter, the font will be justified (either left or centered)
 * relative to those coordinates.
 */
export const Alignment = {
  Centered: "CENTERED",
  Left: "LEFT",
  Auto: "AUTO",
} as const;
export type Alignment = (typeof Alignment)[keyof typeof Alignment] | (string & {});

export const alignmentSchema: EnumSchema<Alignment> = s.enumOf<Alignment>(Alignment);
