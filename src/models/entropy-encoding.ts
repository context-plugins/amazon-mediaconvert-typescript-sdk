import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC. */
export const EntropyEncoding = {
  Cabac: "CABAC",
  Cavlc: "CAVLC",
} as const;
export type EntropyEncoding = (typeof EntropyEncoding)[keyof typeof EntropyEncoding] | (string & {});

export const entropyEncodingSchema: EnumSchema<EntropyEncoding> = s.enumOf<EntropyEncoding>(EntropyEncoding);
