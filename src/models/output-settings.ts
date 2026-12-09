import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hlsSettingsSchema, type HlsSettings } from "./hls-settings.js";

export type OutputSettings = {
  hlsSettings?: HlsSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSettingsSchema: Schema<OutputSettings> = s.object<OutputSettings>(
  {
    hlsSettings: s.optional(s.lazy(() => hlsSettingsSchema)),
    _keysMap: {
      hlsSettings: "HlsSettings",
    },
  },
  { additionalProperties: s.json() },
);
