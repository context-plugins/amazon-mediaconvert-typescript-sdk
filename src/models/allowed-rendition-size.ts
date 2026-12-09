import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requiredSchema, type Required } from "./required.js";

export type AllowedRenditionSize = {
  /** Use Height to define the video resolution height, in pixels, for this rule. */
  height?: number;
  /** Set to ENABLED to force a rendition to be included. */
  required?: Required;
  /** Use Width to define the video resolution width, in pixels, for this rule. */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedRenditionSizeSchema: Schema<AllowedRenditionSize> = s.object<AllowedRenditionSize>(
  {
    height: s.optional(s.int()),
    required: s.optional(s.lazy(() => requiredSchema)),
    width: s.optional(s.int()),
    _keysMap: {
      height: "Height",
      required: "Required",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
