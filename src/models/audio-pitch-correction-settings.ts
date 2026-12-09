import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { slowPalPitchCorrectionSchema, type SlowPalPitchCorrection } from "./slow-pal-pitch-correction.js";

export type AudioPitchCorrectionSettings = {
  /**
   * Use Slow PAL pitch correction to compensate for audio pitch changes during slow PAL frame rate
   * conversion. This setting only applies when Slow PAL is enabled in your output video codec
   * settings. To automatically apply audio pitch correction: Choose Enabled. MediaConvert
   * automatically applies a pitch correction to your output to match the original content's audio
   * pitch. To not apply audio pitch correction: Keep the default value, Disabled.
   */
  slowPalPitchCorrection?: SlowPalPitchCorrection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioPitchCorrectionSettingsSchema: Schema<AudioPitchCorrectionSettings> =
  s.object<AudioPitchCorrectionSettings>(
    {
      slowPalPitchCorrection: s.optional(s.lazy(() => slowPalPitchCorrectionSchema)),
      _keysMap: {
        slowPalPitchCorrection: "SlowPalPitchCorrection",
      },
    },
    { additionalProperties: s.json() },
  );
