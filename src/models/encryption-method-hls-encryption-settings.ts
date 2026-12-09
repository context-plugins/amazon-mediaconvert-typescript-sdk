import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting
 * 'Disabled' in the web interface also disables encryption.
 */
export const EncryptionMethodHlsEncryptionSettings = {
  Aes128: "AES128",
  SampleAes: "SAMPLE_AES",
} as const;
export type EncryptionMethodHlsEncryptionSettings =
  | (typeof EncryptionMethodHlsEncryptionSettings)[keyof typeof EncryptionMethodHlsEncryptionSettings]
  | (string & {});

export const encryptionMethodHlsEncryptionSettingsSchema: EnumSchema<EncryptionMethodHlsEncryptionSettings> =
  s.enumOf<EncryptionMethodHlsEncryptionSettings>(EncryptionMethodHlsEncryptionSettings);
