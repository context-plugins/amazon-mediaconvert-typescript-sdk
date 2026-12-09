import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsamSignalProcessingNotification = {
  /**
   * Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. Form
   * the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the signal
   * processing instructions in the message that you supply. For your MPEG2-TS file outputs, if you
   * want the service to place SCTE-35 markers at the insertion points you specify in the XML
   * document, you must also enable SCTE-35 ESAM. Note that you can either specify an ESAM XML
   * document or enable SCTE-35 passthrough. You can't do both.
   */
  sccXml?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esamSignalProcessingNotificationSchema: Schema<EsamSignalProcessingNotification> =
  s.object<EsamSignalProcessingNotification>(
    {
      sccXml: s.optional(s.string()),
      _keysMap: {
        sccXml: "SccXml",
      },
    },
    { additionalProperties: s.json() },
  );
