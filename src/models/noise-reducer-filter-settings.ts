import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoiseReducerFilterSettings = {
  /** Relative strength of noise reducing filter. Higher values produce stronger filtering. */
  strength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noiseReducerFilterSettingsSchema: Schema<NoiseReducerFilterSettings> =
  s.object<NoiseReducerFilterSettings>(
    {
      strength: s.optional(s.int()),
      _keysMap: {
        strength: "Strength",
      },
    },
    { additionalProperties: s.json() },
  );
