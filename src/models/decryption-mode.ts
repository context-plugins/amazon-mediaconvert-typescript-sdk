import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the encryption mode that you used to encrypt your input files. */
export const DecryptionMode = {
  AesCtr: "AES_CTR",
  AesCbc: "AES_CBC",
  AesGcm: "AES_GCM",
} as const;
export type DecryptionMode = (typeof DecryptionMode)[keyof typeof DecryptionMode] | (string & {});

export const decryptionModeSchema: EnumSchema<DecryptionMode> = s.enumOf<DecryptionMode>(DecryptionMode);
