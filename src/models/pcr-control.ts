import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every
 * Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as
 * the video or audio elementary stream.
 */
export const PcrControl = {
  PcrEveryPesPacket: "PCR_EVERY_PES_PACKET",
  ConfiguredPcrPeriod: "CONFIGURED_PCR_PERIOD",
} as const;
export type PcrControl = (typeof PcrControl)[keyof typeof PcrControl] | (string & {});

export const pcrControlSchema: EnumSchema<PcrControl> = s.enumOf<PcrControl>(PcrControl);
