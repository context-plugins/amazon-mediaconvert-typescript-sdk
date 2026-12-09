import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataProperties = {
  /** The language code of the data track, in three character ISO 639-3 format. */
  languageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPropertiesSchema: Schema<DataProperties> = s.object<DataProperties>(
  {
    languageCode: s.optional(s.string()),
    _keysMap: {
      languageCode: "LanguageCode",
    },
  },
  { additionalProperties: s.json() },
);
