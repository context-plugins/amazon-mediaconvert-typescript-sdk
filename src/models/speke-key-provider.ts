import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionContractConfigurationSchema,
  type EncryptionContractConfiguration,
} from "./encryption-contract-configuration.js";

export type SpekeKeyProvider = {
  /**
   * If you want your key provider to encrypt the content keys that it provides to MediaConvert, set
   * up a certificate with a master key using AWS Certificate Manager. Specify the certificate's
   * Amazon Resource Name (ARN) here.
   */
  certificateArn?: string;
  encryptionContractConfiguration?: EncryptionContractConfiguration;
  /**
   * Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.
   */
  resourceId?: string;
  /**
   * Relates to SPEKE implementation. DRM system identifiers. DASH output groups support a max of
   * two system ids. HLS output groups support a max of 3 system ids. Other group types support one
   * system id. See https://dashif.org/identifiers/content_protection/ for more details.
   */
  systemIds?: string[];
  /**
   * Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide
   * keys for encrypting your content.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spekeKeyProviderSchema: Schema<SpekeKeyProvider> = s.object<SpekeKeyProvider>(
  {
    certificateArn: s.optional(s.string()),
    encryptionContractConfiguration: s.optional(s.lazy(() => encryptionContractConfigurationSchema)),
    resourceId: s.optional(s.string()),
    systemIds: s.optional(s.array(s.string())),
    url: s.optional(s.string()),
    _keysMap: {
      certificateArn: "CertificateArn",
      encryptionContractConfiguration: "EncryptionContractConfiguration",
      resourceId: "ResourceId",
      systemIds: "SystemIds",
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
