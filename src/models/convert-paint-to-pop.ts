import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the presentation style of your input SCC captions. To use the same presentation style as
 * your input: Keep the default value, Disabled. To convert paint-on captions to pop-on: Choose
 * Enabled. We also recommend that you choose Enabled if you notice additional repeated lines in
 * your output captions.
 */
export const ConvertPaintToPop = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ConvertPaintToPop = (typeof ConvertPaintToPop)[keyof typeof ConvertPaintToPop] | (string & {});

export const convertPaintToPopSchema: EnumSchema<ConvertPaintToPop> =
  s.enumOf<ConvertPaintToPop>(ConvertPaintToPop);
