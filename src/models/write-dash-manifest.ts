import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to ENABLED, a DASH MPD manifest will be generated for this output. */
export const WriteDashManifest = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type WriteDashManifest = (typeof WriteDashManifest)[keyof typeof WriteDashManifest] | (string & {});

export const writeDashManifestSchema: EnumSchema<WriteDashManifest> =
  s.enumOf<WriteDashManifest>(WriteDashManifest);
