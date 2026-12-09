import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionMethodSchema, type EncryptionMethod } from "./encryption-method.js";
import {
  initializationVectorInManifestSchema,
  type InitializationVectorInManifest,
} from "./initialization-vector-in-manifest.js";
import { spekeKeyProviderCmafSchema, type SpekeKeyProviderCmaf } from "./speke-key-provider-cmaf.js";
import { staticKeyProviderSchema, type StaticKeyProvider } from "./static-key-provider.js";
import { typeSpekeSchema, type TypeSpeke } from "./type-speke.js";

export type CmafEncryptionSettings = {
  /**
   * Reduce video startup latency by leaving initial segments unencrypted while DRM license
   * retrieval occurs in parallel. This optimization allows immediate playback startup while
   * maintaining content protection for the remainder of the stream. Specify the number of initial
   * segments to leave unencrypted. Omit this field to disable Clear Lead. The HLS manifest will
   * omit #EXT-X-KEY tags during clear segments and insert the first #EXT-X-KEY immediately before
   * the first encrypted segment. Because encryption is applied at the fragment level, the actual
   * duration of unencrypted content may be slightly long
   */
  clearLeadSegments?: number;
  /**
   * This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this
   * parameter is not set then the Initialization Vector will follow the segment number by default.
   */
  constantInitializationVector?: string;
  /**
   * Specify the encryption scheme that you want the service to use when encrypting your CMAF
   * segments. Choose AES-CBC subsample or AES_CTR.
   */
  encryptionMethod?: EncryptionMethod;
  /**
   * When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption
   * initialization vector in the HLS and DASH manifests.
   */
  initializationVectorInManifest?: InitializationVectorInManifest;
  spekeKeyProvider?: SpekeKeyProviderCmaf;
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

export const cmafEncryptionSettingsSchema: Schema<CmafEncryptionSettings> = s.object<CmafEncryptionSettings>(
  {
    clearLeadSegments: s.optional(s.int()),
    constantInitializationVector: s.optional(s.string()),
    encryptionMethod: s.optional(s.lazy(() => encryptionMethodSchema)),
    initializationVectorInManifest: s.optional(s.lazy(() => initializationVectorInManifestSchema)),
    spekeKeyProvider: s.optional(s.lazy(() => spekeKeyProviderCmafSchema)),
    staticKeyProvider: s.optional(s.lazy(() => staticKeyProviderSchema)),
    type: s.optional(s.lazy(() => typeSpekeSchema)),
    _keysMap: {
      clearLeadSegments: "ClearLeadSegments",
      constantInitializationVector: "ConstantInitializationVector",
      encryptionMethod: "EncryptionMethod",
      initializationVectorInManifest: "InitializationVectorInManifest",
      spekeKeyProvider: "SpekeKeyProvider",
      staticKeyProvider: "StaticKeyProvider",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
