import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption
 * initialization vector in the HLS and DASH manifests.
 */
export const InitializationVectorInManifest = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type InitializationVectorInManifest =
  | (typeof InitializationVectorInManifest)[keyof typeof InitializationVectorInManifest]
  | (string & {});

export const initializationVectorInManifestSchema: EnumSchema<InitializationVectorInManifest> =
  s.enumOf<InitializationVectorInManifest>(InitializationVectorInManifest);
