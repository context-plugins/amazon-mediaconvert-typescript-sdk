import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If
 * you choose Upconvert, MediaConvert includes the captions data in two ways: it passes the 608 data
 * through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the
 * 608 data into 708.
 */
export const Convert608To708 = {
  Upconvert: "UPCONVERT",
  Disabled: "DISABLED",
} as const;
export type Convert608To708 = (typeof Convert608To708)[keyof typeof Convert608To708] | (string & {});

export const convert608To708Schema: EnumSchema<Convert608To708> = s.enumOf<Convert608To708>(Convert608To708);
