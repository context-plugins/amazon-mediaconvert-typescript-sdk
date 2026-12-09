import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoDetail = {
  /** Height in pixels for the output */
  heightInPx?: number;
  /** Width in pixels for the output */
  widthInPx?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoDetailSchema: Schema<VideoDetail> = s.object<VideoDetail>(
  {
    heightInPx: s.optional(s.int()),
    widthInPx: s.optional(s.int()),
    _keysMap: {
      heightInPx: "HeightInPx",
      widthInPx: "WidthInPx",
    },
  },
  { additionalProperties: s.json() },
);
