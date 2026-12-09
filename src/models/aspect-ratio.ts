import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AspectRatio = {
  /**
   * The denominator, or bottom number, in the fractional aspect ratio. For example, for a display
   * aspect ratio of 16 / 9, the denominator would be 9.
   */
  denominator?: number;
  /**
   * The numerator, or top number, in the fractional aspect ratio. For example, for a display aspect
   * ratio of 16 / 9, the numerator would be 16.
   */
  numerator?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aspectRatioSchema: Schema<AspectRatio> = s.object<AspectRatio>(
  {
    denominator: s.optional(s.int()),
    numerator: s.optional(s.int()),
    _keysMap: {
      denominator: "Denominator",
      numerator: "Numerator",
    },
  },
  { additionalProperties: s.json() },
);
