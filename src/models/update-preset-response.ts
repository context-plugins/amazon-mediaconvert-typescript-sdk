import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetSchema, type Preset } from "./preset.js";

export type UpdatePresetResponse = {
  preset?: Preset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePresetResponseSchema: Schema<UpdatePresetResponse> = s.object<UpdatePresetResponse>(
  {
    preset: s.optional(s.lazy(() => presetSchema)),
    _keysMap: {
      preset: "Preset",
    },
  },
  { additionalProperties: s.json() },
);
