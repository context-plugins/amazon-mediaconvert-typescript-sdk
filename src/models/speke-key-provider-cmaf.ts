import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionContractConfigurationSchema,
  type EncryptionContractConfiguration,
} from "./encryption-contract-configuration.js";

export type SpekeKeyProviderCmaf = {
  /**
   * If you want your key provider to encrypt the content keys that it provides to MediaConvert, set
   * up a certificate with a master key using AWS Certificate Manager. Specify the certificate's
   * Amazon Resource Name (ARN) here.
   */
  certificateArn?: string;
  /**
   * Specify the DRM system IDs that you want signaled in the DASH manifest that MediaConvert
   * creates as part of this CMAF package. The DASH manifest can currently signal up to three system
   * IDs. For more information, see https://dashif.org/identifiers/content_protection/.
   */
  dashSignaledSystemIds?: string[];
  encryptionContractConfiguration?: EncryptionContractConfiguration;
  /**
   * Specify up to 3 DRM system IDs that you want signaled in the HLS manifest that MediaConvert
   * creates as part of this CMAF package. For more information, see
   * https://dashif.org/identifiers/content_protection/.
   */
  hlsSignaledSystemIds?: string[];
  /**
   * Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.
   */
  resourceId?: string;
  /**
   * Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide
   * keys for encrypting your content.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spekeKeyProviderCmafSchema: Schema<SpekeKeyProviderCmaf> = s.object<SpekeKeyProviderCmaf>(
  {
    certificateArn: s.optional(s.string()),
    dashSignaledSystemIds: s.optional(s.array(s.string())),
    encryptionContractConfiguration: s.optional(s.lazy(() => encryptionContractConfigurationSchema)),
    hlsSignaledSystemIds: s.optional(s.array(s.string())),
    resourceId: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      certificateArn: "CertificateArn",
      dashSignaledSystemIds: "DashSignaledSystemIds",
      encryptionContractConfiguration: "EncryptionContractConfiguration",
      hlsSignaledSystemIds: "HlsSignaledSystemIds",
      resourceId: "ResourceId",
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
