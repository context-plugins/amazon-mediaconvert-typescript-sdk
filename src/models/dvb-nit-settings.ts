import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DvbNitSettings = {
  /** The numeric value placed in the Network Information Table (NIT). */
  networkId?: number;
  /**
   * The network name text placed in the network_name_descriptor inside the Network Information
   * Table. Maximum length is 256 characters.
   */
  networkName?: string;
  /** The number of milliseconds between instances of this table in the output transport stream. */
  nitInterval?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbNitSettingsSchema: Schema<DvbNitSettings> = s.object<DvbNitSettings>(
  {
    networkId: s.optional(s.int()),
    networkName: s.optional(s.string()),
    nitInterval: s.optional(s.int()),
    _keysMap: {
      networkId: "NetworkId",
      networkName: "NetworkName",
      nitInterval: "NitInterval",
    },
  },
  { additionalProperties: s.json() },
);
