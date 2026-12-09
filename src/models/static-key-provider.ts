import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StaticKeyProvider = {
  /**
   * Relates to DRM implementation. Sets the value of the KEYFORMAT attribute. Must be 'identity' or
   * a reverse DNS string. May be omitted to indicate an implicit value of 'identity'.
   */
  keyFormat?: string;
  /**
   * Relates to DRM implementation. Either a single positive integer version value or a slash
   * delimited list of version values (1/2/3).
   */
  keyFormatVersions?: string;
  /** Relates to DRM implementation. Use a 32-character hexidecimal string to specify Key Value. */
  staticKeyValue?: string;
  /**
   * Relates to DRM implementation. The location of the license server used for protecting content.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticKeyProviderSchema: Schema<StaticKeyProvider> = s.object<StaticKeyProvider>(
  {
    keyFormat: s.optional(s.string()),
    keyFormatVersions: s.optional(s.string()),
    staticKeyValue: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      keyFormat: "KeyFormat",
      keyFormatVersions: "KeyFormatVersions",
      staticKeyValue: "StaticKeyValue",
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
