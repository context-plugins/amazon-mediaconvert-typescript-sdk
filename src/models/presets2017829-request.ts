import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetSettingsSchema, type PresetSettings } from "./preset-settings.js";

export type Presets2017829Request = {
  /** Optional. A category for the preset you are creating. */
  category?: string;
  /** Optional. A description of the preset you are creating. */
  description?: string;
  /** The name of the preset you are creating. */
  name: string;
  settings: PresetSettings;
  /**
   * The tags that you want to add to the resource. You can tag resources with a key-value pair or
   * with only a key.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presets2017829RequestSchema: Schema<Presets2017829Request> = s.object<Presets2017829Request>(
  {
    category: s.optional(s.string()),
    description: s.optional(s.string()),
    name: s.string(),
    settings: presetSettingsSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      category: "Category",
      description: "Description",
      name: "Name",
      settings: "Settings",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
