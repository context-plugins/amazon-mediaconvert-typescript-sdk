import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the units for GOP size. If you don't specify a value here, by default the encoder
 * measures GOP size in frames.
 */
export const GopSizeUnitsMpeg2Settings = {
  Frames: "FRAMES",
  Seconds: "SECONDS",
} as const;
export type GopSizeUnitsMpeg2Settings =
  | (typeof GopSizeUnitsMpeg2Settings)[keyof typeof GopSizeUnitsMpeg2Settings]
  | (string & {});

export const gopSizeUnitsMpeg2SettingsSchema: EnumSchema<GopSizeUnitsMpeg2Settings> =
  s.enumOf<GopSizeUnitsMpeg2Settings>(GopSizeUnitsMpeg2Settings);
