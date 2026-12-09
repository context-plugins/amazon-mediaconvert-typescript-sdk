import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether a Dolby Vision component is present in the track. */
export const BaseLayer = {
  Present: "PRESENT",
  Absent: "ABSENT",
} as const;
export type BaseLayer = (typeof BaseLayer)[keyof typeof BaseLayer] | (string & {});

export const baseLayerSchema: EnumSchema<BaseLayer> = s.enumOf<BaseLayer>(BaseLayer);
