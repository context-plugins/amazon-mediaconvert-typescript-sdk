import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automatedAbrSettingsSchema, type AutomatedAbrSettings } from "./automated-abr-settings.js";

export type AutomatedEncodingSettings = {
  abrSettings?: AutomatedAbrSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedEncodingSettingsSchema: Schema<AutomatedEncodingSettings> =
  s.object<AutomatedEncodingSettings>(
    {
      abrSettings: s.optional(s.lazy(() => automatedAbrSettingsSchema)),
      _keysMap: {
        abrSettings: "AbrSettings",
      },
    },
    { additionalProperties: s.json() },
  );
