import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The four character code for the uncompressed video. */
export const Fourcc = {
  I420: "I420",
  I422: "I422",
  I444: "I444",
} as const;
export type Fourcc = (typeof Fourcc)[keyof typeof Fourcc] | (string & {});

export const fourccSchema: EnumSchema<Fourcc> = s.enumOf<Fourcc>(Fourcc);
