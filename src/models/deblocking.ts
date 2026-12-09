import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Deblocking to improve the video quality of your output by smoothing the edges of macroblock
 * artifacts created during video compression. To reduce blocking artifacts at block boundaries, and
 * improve overall video quality: Keep the default value, Enabled. To not apply any deblocking:
 * Choose Disabled. Visible block edge artifacts might appear in the output, especially at lower
 * bitrates.
 */
export const Deblocking = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Deblocking = (typeof Deblocking)[keyof typeof Deblocking] | (string & {});

export const deblockingSchema: EnumSchema<Deblocking> = s.enumOf<Deblocking>(Deblocking);
