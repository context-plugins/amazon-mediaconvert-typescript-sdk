import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When enabled, a C2PA compliant manifest will be generated, signed and embeded in the output. For
 * more information on C2PA, see https://c2pa.org/specifications/specifications/2.1/index.html
 */
export const C2PaManifest = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type C2PaManifest = (typeof C2PaManifest)[keyof typeof C2PaManifest] | (string & {});

export const c2PaManifestSchema: EnumSchema<C2PaManifest> = s.enumOf<C2PaManifest>(C2PaManifest);
