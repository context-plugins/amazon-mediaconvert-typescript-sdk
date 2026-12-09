import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { decryptionModeSchema, type DecryptionMode } from "./decryption-mode.js";

export type InputDecryptionSettings = {
  /** Specify the encryption mode that you used to encrypt your input files. */
  decryptionMode?: DecryptionMode;
  /**
   * Warning! Don't provide your encryption key in plaintext. Your job settings could be
   * intercepted, making your encrypted content vulnerable. Specify the encrypted version of the
   * data key that you used to encrypt your content. The data key must be encrypted by AWS Key
   * Management Service (KMS). The key can be 128, 192, or 256 bits.
   */
  encryptedDecryptionKey?: string;
  /**
   * Specify the initialization vector that you used when you encrypted your content before
   * uploading it to Amazon S3. You can use a 16-byte initialization vector with any encryption
   * mode. Or, you can use a 12-byte initialization vector with GCM or CTR. MediaConvert accepts
   * only initialization vectors that are base64-encoded.
   */
  initializationVector?: string;
  /**
   * Specify the AWS Region for AWS Key Management Service (KMS) that you used to encrypt your data
   * key, if that Region is different from the one you are using for AWS Elemental MediaConvert.
   */
  kmsKeyRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDecryptionSettingsSchema: Schema<InputDecryptionSettings> =
  s.object<InputDecryptionSettings>(
    {
      decryptionMode: s.optional(s.lazy(() => decryptionModeSchema)),
      encryptedDecryptionKey: s.optional(s.string()),
      initializationVector: s.optional(s.string()),
      kmsKeyRegion: s.optional(s.string()),
      _keysMap: {
        decryptionMode: "DecryptionMode",
        encryptedDecryptionKey: "EncryptedDecryptionKey",
        initializationVector: "InitializationVector",
        kmsKeyRegion: "KmsKeyRegion",
      },
    },
    { additionalProperties: s.json() },
  );
