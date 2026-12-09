import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type S3EncryptionSettings = {
  /**
   * Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS
   * also encrypts the data keys themselves, using a customer master key (CMK), and then stores the
   * encrypted data keys alongside your encrypted content. Use this setting to specify which AWS
   * service manages the CMK. For simplest set up, choose Amazon S3. If you want your master key to
   * be managed by AWS Key Management Service (KMS), choose AWS KMS. By default, when you choose AWS
   * KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt
   * your data keys. You can optionally c
   */
  encryptionType?: EncryptionType;
  /**
   * Optionally, specify the encryption context that you want to use alongside your KMS key. AWS KMS
   * uses this encryption context as additional authenticated data (AAD) to support authenticated
   * encryption. This value must be a base64-encoded UTF-8 string holding JSON which represents a
   * string-string map. To use this setting, you must also set Server-side encryption to AWS KMS.
   * For more information about encryption context, see:
   * https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context.
   */
  kmsEncryptionContext?: string;
  /**
   * Optionally, specify the customer master key (CMK) that you want to use to encrypt the data key
   * that AWS uses to encrypt your output content. Enter the Amazon Resource Name (ARN) of the CMK.
   * To use this setting, you must also set Server-side encryption to AWS KMS. If you set
   * Server-side encryption to AWS KMS but don't specify a CMK here, AWS uses the AWS managed CMK
   * associated with Amazon S3.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3EncryptionSettingsSchema: Schema<S3EncryptionSettings> = s.object<S3EncryptionSettings>(
  {
    encryptionType: s.optional(s.lazy(() => encryptionTypeSchema)),
    kmsEncryptionContext: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      encryptionType: "EncryptionType",
      kmsEncryptionContext: "KmsEncryptionContext",
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
