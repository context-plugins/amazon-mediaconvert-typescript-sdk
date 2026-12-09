import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsamManifestConfirmConditionNotification = {
  /**
   * Provide your ESAM ManifestConfirmConditionNotification XML document inside your JSON job
   * settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the
   * Manifest Conditioning instructions in the message that you supply.
   */
  mccXml?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esamManifestConfirmConditionNotificationSchema: Schema<EsamManifestConfirmConditionNotification> =
  s.object<EsamManifestConfirmConditionNotification>(
    {
      mccXml: s.optional(s.string()),
      _keysMap: {
        mccXml: "MccXml",
      },
    },
    { additionalProperties: s.json() },
  );
