import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeletextSourceSettings = {
  /**
   * Use Page Number to specify the three-digit hexadecimal page number that will be used for
   * Teletext captions. Do not use this setting if you are passing through teletext from the input
   * source to output.
   */
  pageNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teletextSourceSettingsSchema: Schema<TeletextSourceSettings> = s.object<TeletextSourceSettings>(
  {
    pageNumber: s.optional(s.string()),
    _keysMap: {
      pageNumber: "PageNumber",
    },
  },
  { additionalProperties: s.json() },
);
