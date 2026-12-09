import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DashAdaptationSetGrouping = {
  Codec: "CODEC",
} as const;
export type DashAdaptationSetGrouping =
  | (typeof DashAdaptationSetGrouping)[keyof typeof DashAdaptationSetGrouping]
  | (string & {});

export const dashAdaptationSetGroupingSchema: EnumSchema<DashAdaptationSetGrouping> =
  s.enumOf<DashAdaptationSetGrouping>(DashAdaptationSetGrouping);
