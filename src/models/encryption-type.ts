import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also
 * encrypts the data keys themselves, using a customer master key (CMK), and then stores the
 * encrypted data keys alongside your encrypted content. Use this setting to specify which AWS
 * service manages the CMK. For simplest set up, choose Amazon S3. If you want your master key to be
 * managed by AWS Key Management Service (KMS), choose AWS KMS. By default, when you choose AWS KMS,
 * KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data
 * keys. You can optionally c
 */
export const EncryptionType = {
  ServerSideEncryptionS3: "SERVER_SIDE_ENCRYPTION_S3",
  ServerSideEncryptionKms: "SERVER_SIDE_ENCRYPTION_KMS",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
