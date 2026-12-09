import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Choose how the service meters the loudness of your audio. */
export const MeteringMode = {
  LeqA: "LEQ_A",
  ItuBs17701: "ITU_BS_1770_1",
  ItuBs17702: "ITU_BS_1770_2",
  ItuBs17703: "ITU_BS_1770_3",
  ItuBs17704: "ITU_BS_1770_4",
} as const;
export type MeteringMode = (typeof MeteringMode)[keyof typeof MeteringMode] | (string & {});

export const meteringModeSchema: EnumSchema<MeteringMode> = s.enumOf<MeteringMode>(MeteringMode);
