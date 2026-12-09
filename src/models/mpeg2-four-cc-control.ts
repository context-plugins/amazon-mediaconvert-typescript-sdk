import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes.
 * This increases compatibility with Apple editors and players, but may decrease compatibility with
 * other players. Only applicable when the video codec is MPEG2.
 */
export const Mpeg2FourCcControl = {
  Xdcam: "XDCAM",
  Mpeg: "MPEG",
} as const;
export type Mpeg2FourCcControl = (typeof Mpeg2FourCcControl)[keyof typeof Mpeg2FourCcControl] | (string & {});

export const mpeg2FourCcControlSchema: EnumSchema<Mpeg2FourCcControl> =
  s.enumOf<Mpeg2FourCcControl>(Mpeg2FourCcControl);
