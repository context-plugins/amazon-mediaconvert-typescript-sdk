import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether a Dolby Vision component is present in the track. */
export const Rpu = {
  Present: "PRESENT",
  Absent: "ABSENT",
} as const;
export type Rpu = (typeof Rpu)[keyof typeof Rpu] | (string & {});

export const rpuSchema: EnumSchema<Rpu> = s.enumOf<Rpu>(Rpu);
