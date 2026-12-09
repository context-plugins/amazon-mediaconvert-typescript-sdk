import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting
 * blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise
 * Initialization Vector is not in the manifest.
 */
export const InitializationVectorInManifestHlsEncryptionSettings = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type InitializationVectorInManifestHlsEncryptionSettings =
  | (typeof InitializationVectorInManifestHlsEncryptionSettings)[keyof typeof InitializationVectorInManifestHlsEncryptionSettings]
  | (string & {});

export const initializationVectorInManifestHlsEncryptionSettingsSchema: EnumSchema<InitializationVectorInManifestHlsEncryptionSettings> =
  s.enumOf<InitializationVectorInManifestHlsEncryptionSettings>(
    InitializationVectorInManifestHlsEncryptionSettings,
  );
