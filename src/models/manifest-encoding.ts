import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Manifest encoding to specify the encoding format for the server and client manifest. Valid
 * options are utf8 and utf16.
 */
export const ManifestEncoding = {
  Utf8: "UTF8",
  Utf16: "UTF16",
} as const;
export type ManifestEncoding = (typeof ManifestEncoding)[keyof typeof ManifestEncoding] | (string & {});

export const manifestEncodingSchema: EnumSchema<ManifestEncoding> =
  s.enumOf<ManifestEncoding>(ManifestEncoding);
