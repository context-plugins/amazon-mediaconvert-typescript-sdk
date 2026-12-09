import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to ENABLED, an Apple HLS manifest will be generated for this output. */
export const WriteHlsManifest = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type WriteHlsManifest = (typeof WriteHlsManifest)[keyof typeof WriteHlsManifest] | (string & {});

export const writeHlsManifestSchema: EnumSchema<WriteHlsManifest> =
  s.enumOf<WriteHlsManifest>(WriteHlsManifest);
