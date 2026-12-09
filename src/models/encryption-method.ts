import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the encryption scheme that you want the service to use when encrypting your CMAF
 * segments. Choose AES-CBC subsample or AES_CTR.
 */
export const EncryptionMethod = {
  SampleAes: "SAMPLE_AES",
  AesCtr: "AES_CTR",
} as const;
export type EncryptionMethod = (typeof EncryptionMethod)[keyof typeof EncryptionMethod] | (string & {});

export const encryptionMethodSchema: EnumSchema<EncryptionMethod> =
  s.enumOf<EncryptionMethod>(EncryptionMethod);
