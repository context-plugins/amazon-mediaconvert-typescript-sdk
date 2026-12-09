import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetSettingsSchema, type PresetSettings } from "./preset-settings.js";

export type Presets2017829RequestUpdatePreset = {
  /** The new category for the preset, if you are changing it. */
  category?: string;
  /** The new description for the preset, if you are changing it. */
  description?: string;
  settings?: PresetSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presets2017829RequestUpdatePresetSchema: Schema<Presets2017829RequestUpdatePreset> =
  s.object<Presets2017829RequestUpdatePreset>(
    {
      category: s.optional(s.string()),
      description: s.optional(s.string()),
      settings: s.optional(s.lazy(() => presetSettingsSchema)),
      _keysMap: {
        category: "Category",
        description: "Description",
        settings: "Settings",
      },
    },
    { additionalProperties: s.json() },
  );
