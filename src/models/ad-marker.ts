import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdMarker = {
  Elemental: "ELEMENTAL",
  ElementalScte35: "ELEMENTAL_SCTE35",
} as const;
export type AdMarker = (typeof AdMarker)[keyof typeof AdMarker] | (string & {});

export const adMarkerSchema: EnumSchema<AdMarker> = s.enumOf<AdMarker>(AdMarker);
