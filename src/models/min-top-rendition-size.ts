import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MinTopRenditionSize = {
  /** Use Height to define the video resolution height, in pixels, for this rule. */
  height?: number;
  /** Use Width to define the video resolution width, in pixels, for this rule. */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const minTopRenditionSizeSchema: Schema<MinTopRenditionSize> = s.object<MinTopRenditionSize>(
  {
    height: s.optional(s.int()),
    width: s.optional(s.int()),
    _keysMap: {
      height: "Height",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
