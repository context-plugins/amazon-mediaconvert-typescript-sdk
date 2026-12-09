import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoiseReducerSpatialFilterSettings = {
  /**
   * Specify strength of post noise reduction sharpening filter, with 0 disabling the filter and 3
   * enabling it at maximum strength.
   */
  postFilterSharpenStrength?: number;
  /**
   * The speed of the filter, from -2 (lower speed) to 3 (higher speed), with 0 being the nominal
   * value.
   */
  speed?: number;
  /** Relative strength of noise reducing filter. Higher values produce stronger filtering. */
  strength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noiseReducerSpatialFilterSettingsSchema: Schema<NoiseReducerSpatialFilterSettings> =
  s.object<NoiseReducerSpatialFilterSettings>(
    {
      postFilterSharpenStrength: s.optional(s.int()),
      speed: s.optional(s.int()),
      strength: s.optional(s.int()),
      _keysMap: {
        postFilterSharpenStrength: "PostFilterSharpenStrength",
        speed: "Speed",
        strength: "Strength",
      },
    },
    { additionalProperties: s.json() },
  );
