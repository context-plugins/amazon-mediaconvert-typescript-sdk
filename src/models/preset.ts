import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetSettingsSchema, type PresetSettings } from "./preset-settings.js";
import {
  typeAwsElementalMediaConvertPresetsApiSchema,
  type TypeAwsElementalMediaConvertPresetsApi,
} from "./type-aws-elemental-media-convert-presets-api.js";

export type Preset = {
  /** An identifier for this resource that is unique within all of AWS. */
  arn?: string;
  /** An optional category you create to organize your presets. */
  category?: string;
  /** The timestamp in epoch seconds for preset creation. */
  createdAt?: Date;
  /** An optional description you create for each preset. */
  description?: string;
  /** The timestamp in epoch seconds when the preset was last updated. */
  lastUpdated?: Date;
  /** A name you create for each preset. Each name must be unique within your account. */
  name: string;
  settings: PresetSettings;
  /**
   * A preset can be of two types: system or custom. System or built-in preset can't be modified or
   * deleted by the user.
   */
  type?: TypeAwsElementalMediaConvertPresetsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presetSchema: Schema<Preset> = s.object<Preset>(
  {
    arn: s.optional(s.string()),
    category: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    lastUpdated: s.optional(s.dateTime()),
    name: s.string(),
    settings: presetSettingsSchema,
    type: s.optional(s.lazy(() => typeAwsElementalMediaConvertPresetsApiSchema)),
    _keysMap: {
      arn: "Arn",
      category: "Category",
      createdAt: "CreatedAt",
      description: "Description",
      lastUpdated: "LastUpdated",
      name: "Name",
      settings: "Settings",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
