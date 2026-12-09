import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Specify how the transcoder performs framerate conversion. The default behavior is to
 * use Drop duplicate (DUPLICATE_DROP) conversion. When you choose Interpolate (INTERPOLATE)
 * instead, the conversion produces smoother motion.
 */
export const FramerateConversionAlgorithmGifSettings = {
  DuplicateDrop: "DUPLICATE_DROP",
  Interpolate: "INTERPOLATE",
} as const;
export type FramerateConversionAlgorithmGifSettings =
  | (typeof FramerateConversionAlgorithmGifSettings)[keyof typeof FramerateConversionAlgorithmGifSettings]
  | (string & {});

export const framerateConversionAlgorithmGifSettingsSchema: EnumSchema<FramerateConversionAlgorithmGifSettings> =
  s.enumOf<FramerateConversionAlgorithmGifSettings>(FramerateConversionAlgorithmGifSettings);
