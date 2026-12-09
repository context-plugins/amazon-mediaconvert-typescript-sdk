import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the Bit depth. You can choose 8-bit or 10-bit. */
export const BitDepth = {
  Bit8: "BIT_8",
  Bit10: "BIT_10",
} as const;
export type BitDepth = (typeof BitDepth)[keyof typeof BitDepth] | (string & {});

export const bitDepthSchema: EnumSchema<BitDepth> = s.enumOf<BitDepth>(BitDepth);
