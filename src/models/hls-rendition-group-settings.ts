import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { renditionLanguageCodeSchema, type RenditionLanguageCode } from "./rendition-language-code.js";

export type HlsRenditionGroupSettings = {
  /** Optional. Specify alternative group ID */
  renditionGroupId?: string;
  /**
   * Optionally specify the language, using an ISO 639-2 or ISO 639-3 three-letter code in all
   * capital letters. You can find a list of codes at:
   * https://www.loc.gov/standards/iso639-2/php/code_list.php
   */
  renditionLanguageCode?: RenditionLanguageCode;
  /** Optional. Specify media name */
  renditionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsRenditionGroupSettingsSchema: Schema<HlsRenditionGroupSettings> =
  s.object<HlsRenditionGroupSettings>(
    {
      renditionGroupId: s.optional(s.string()),
      renditionLanguageCode: s.optional(s.lazy(() => renditionLanguageCodeSchema)),
      renditionName: s.optional(s.string()),
      _keysMap: {
        renditionGroupId: "RenditionGroupId",
        renditionLanguageCode: "RenditionLanguageCode",
        renditionName: "RenditionName",
      },
    },
    { additionalProperties: s.json() },
  );
