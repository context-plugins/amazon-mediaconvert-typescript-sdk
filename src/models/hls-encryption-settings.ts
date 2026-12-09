import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionMethodHlsEncryptionSettingsSchema,
  type EncryptionMethodHlsEncryptionSettings,
} from "./encryption-method-hls-encryption-settings.js";
import {
  initializationVectorInManifestHlsEncryptionSettingsSchema,
  type InitializationVectorInManifestHlsEncryptionSettings,
} from "./initialization-vector-in-manifest-hls-encryption-settings.js";
import { offlineEncryptedSchema, type OfflineEncrypted } from "./offline-encrypted.js";
import { spekeKeyProviderSchema, type SpekeKeyProvider } from "./speke-key-provider.js";
import { staticKeyProviderSchema, type StaticKeyProvider } from "./static-key-provider.js";
import { typeSpekeSchema, type TypeSpeke } from "./type-speke.js";

export type HlsEncryptionSettings = {
  /**
   * This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this
   * parameter is not set then the Initialization Vector will follow the segment number by default.
   */
  constantInitializationVector?: string;
  /**
   * Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting
   * 'Disabled' in the web interface also disables encryption.
   */
  encryptionMethod?: EncryptionMethodHlsEncryptionSettings;
  /**
   * The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting
   * blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise
   * Initialization Vector is not in the manifest.
   */
  initializationVectorInManifest?: InitializationVectorInManifestHlsEncryptionSettings;
  /**
   * Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This
   * allows for offline Apple HLS FairPlay content protection.
   */
  offlineEncrypted?: OfflineEncrypted;
  spekeKeyProvider?: SpekeKeyProvider;
  staticKeyProvider?: StaticKeyProvider;
  /**
   * Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE
   * standard. For more information about SPEKE, see
   * https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.
   */
  type?: TypeSpeke;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsEncryptionSettingsSchema: Schema<HlsEncryptionSettings> = s.object<HlsEncryptionSettings>(
  {
    constantInitializationVector: s.optional(s.string()),
    encryptionMethod: s.optional(s.lazy(() => encryptionMethodHlsEncryptionSettingsSchema)),
    initializationVectorInManifest: s.optional(
      s.lazy(() => initializationVectorInManifestHlsEncryptionSettingsSchema),
    ),
    offlineEncrypted: s.optional(s.lazy(() => offlineEncryptedSchema)),
    spekeKeyProvider: s.optional(s.lazy(() => spekeKeyProviderSchema)),
    staticKeyProvider: s.optional(s.lazy(() => staticKeyProviderSchema)),
    type: s.optional(s.lazy(() => typeSpekeSchema)),
    _keysMap: {
      constantInitializationVector: "ConstantInitializationVector",
      encryptionMethod: "EncryptionMethod",
      initializationVectorInManifest: "InitializationVectorInManifest",
      offlineEncrypted: "OfflineEncrypted",
      spekeKeyProvider: "SpekeKeyProvider",
      staticKeyProvider: "StaticKeyProvider",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
