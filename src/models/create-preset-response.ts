import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetSchema, type Preset } from "./preset.js";

export type CreatePresetResponse = {
  preset?: Preset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPresetResponseSchema: Schema<CreatePresetResponse> = s.object<CreatePresetResponse>(
  {
    preset: s.optional(s.lazy(() => presetSchema)),
    _keysMap: {
      preset: "Preset",
    },
  },
  { additionalProperties: s.json() },
);
