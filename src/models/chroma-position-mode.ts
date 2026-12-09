import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the chroma sample positioning metadata for your H.264 or H.265 output. To have
 * MediaConvert automatically determine chroma positioning: We recommend that you keep the default
 * value, Auto. To specify center positioning: Choose Force center. To specify top left positioning:
 * Choose Force top left.
 */
export const ChromaPositionMode = {
  Auto: "AUTO",
  ForceCenter: "FORCE_CENTER",
  ForceTopLeft: "FORCE_TOP_LEFT",
} as const;
export type ChromaPositionMode = (typeof ChromaPositionMode)[keyof typeof ChromaPositionMode] | (string & {});

export const chromaPositionModeSchema: EnumSchema<ChromaPositionMode> =
  s.enumOf<ChromaPositionMode>(ChromaPositionMode);
