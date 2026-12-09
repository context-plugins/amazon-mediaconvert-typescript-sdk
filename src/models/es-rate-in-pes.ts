import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Controls whether to include the ES Rate field in the PES header. */
export const EsRateInPes = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type EsRateInPes = (typeof EsRateInPes)[keyof typeof EsRateInPes] | (string & {});

export const esRateInPesSchema: EnumSchema<EsRateInPes> = s.enumOf<EsRateInPes>(EsRateInPes);
