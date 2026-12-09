import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized
 * Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as
 * the video or audio elementary stream.
 */
export const PcrControlM3U8Settings = {
  PcrEveryPesPacket: "PCR_EVERY_PES_PACKET",
  ConfiguredPcrPeriod: "CONFIGURED_PCR_PERIOD",
} as const;
export type PcrControlM3U8Settings =
  | (typeof PcrControlM3U8Settings)[keyof typeof PcrControlM3U8Settings]
  | (string & {});

export const pcrControlM3U8SettingsSchema: EnumSchema<PcrControlM3U8Settings> =
  s.enumOf<PcrControlM3U8Settings>(PcrControlM3U8Settings);
