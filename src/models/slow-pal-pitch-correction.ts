import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Slow PAL pitch correction to compensate for audio pitch changes during slow PAL frame rate
 * conversion. This setting only applies when Slow PAL is enabled in your output video codec
 * settings. To automatically apply audio pitch correction: Choose Enabled. MediaConvert
 * automatically applies a pitch correction to your output to match the original content's audio
 * pitch. To not apply audio pitch correction: Keep the default value, Disabled.
 */
export const SlowPalPitchCorrection = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SlowPalPitchCorrection =
  | (typeof SlowPalPitchCorrection)[keyof typeof SlowPalPitchCorrection]
  | (string & {});

export const slowPalPitchCorrectionSchema: EnumSchema<SlowPalPitchCorrection> =
  s.enumOf<SlowPalPitchCorrection>(SlowPalPitchCorrection);
