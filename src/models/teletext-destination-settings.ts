import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageTypeSchema, type PageType } from "./page-type.js";

export type TeletextDestinationSettings = {
  /**
   * Set pageNumber to the Teletext page number for the destination captions for this output. This
   * value must be a three-digit hexadecimal string; strings ending in -FF are invalid. If you are
   * passing through the entire set of Teletext data, do not use this field.
   */
  pageNumber?: string;
  /**
   * Specify the page types for this Teletext page. If you don't specify a value here, the service
   * sets the page type to the default value Subtitle. If you pass through the entire set of
   * Teletext data, don't use this field. When you pass through a set of Teletext pages, your output
   * has the same page types as your input.
   */
  pageTypes?: PageType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teletextDestinationSettingsSchema: Schema<TeletextDestinationSettings> =
  s.object<TeletextDestinationSettings>(
    {
      pageNumber: s.optional(s.string()),
      pageTypes: s.optional(s.array(s.lazy(() => pageTypeSchema))),
      _keysMap: {
        pageNumber: "PageNumber",
        pageTypes: "PageTypes",
      },
    },
    { additionalProperties: s.json() },
  );
