import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether this set of input captions appears in your outputs in both STL and Teletext
 * format. If you choose Upconvert, MediaConvert includes the captions data in two ways: it passes
 * the STL data through using the Teletext compatibility bytes fields of the Teletext wrapper, and
 * it also translates the STL data into Teletext.
 */
export const UpconvertStlToTeletext = {
  Upconvert: "UPCONVERT",
  Disabled: "DISABLED",
} as const;
export type UpconvertStlToTeletext =
  | (typeof UpconvertStlToTeletext)[keyof typeof UpconvertStlToTeletext]
  | (string & {});

export const upconvertStlToTeletextSchema: EnumSchema<UpconvertStlToTeletext> =
  s.enumOf<UpconvertStlToTeletext>(UpconvertStlToTeletext);
