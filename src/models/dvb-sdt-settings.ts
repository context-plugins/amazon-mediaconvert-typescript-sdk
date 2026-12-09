import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputSdtSchema, type OutputSdt } from "./output-sdt.js";

export type DvbSdtSettings = {
  /**
   * Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT
   * information from input stream to output stream. "Follow input SDT if present" copies SDT
   * information from input stream to output stream if SDT information is present in the input,
   * otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will
   * enter the SDT information. "No SDT" means output stream will not contain SDT information.
   */
  outputSdt?: OutputSdt;
  /** The number of milliseconds between instances of this table in the output transport stream. */
  sdtInterval?: number;
  /**
   * The service name placed in the service_descriptor in the Service Description Table. Maximum
   * length is 256 characters.
   */
  serviceName?: string;
  /**
   * The service provider name placed in the service_descriptor in the Service Description Table.
   * Maximum length is 256 characters.
   */
  serviceProviderName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbSdtSettingsSchema: Schema<DvbSdtSettings> = s.object<DvbSdtSettings>(
  {
    outputSdt: s.optional(s.lazy(() => outputSdtSchema)),
    sdtInterval: s.optional(s.int()),
    serviceName: s.optional(s.string()),
    serviceProviderName: s.optional(s.string()),
    _keysMap: {
      outputSdt: "OutputSdt",
      sdtInterval: "SdtInterval",
      serviceName: "ServiceName",
      serviceProviderName: "ServiceProviderName",
    },
  },
  { additionalProperties: s.json() },
);
