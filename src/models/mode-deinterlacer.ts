import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Deinterlacer to choose how the service will do deinterlacing. Default is Deinterlace. -
 * Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i
 * to progressive 23.976p. - Adaptive auto-detects and converts to progressive.
 */
export const ModeDeinterlacer = {
  Deinterlace: "DEINTERLACE",
  InverseTelecine: "INVERSE_TELECINE",
  Adaptive: "ADAPTIVE",
} as const;
export type ModeDeinterlacer = (typeof ModeDeinterlacer)[keyof typeof ModeDeinterlacer] | (string & {});

export const modeDeinterlacerSchema: EnumSchema<ModeDeinterlacer> =
  s.enumOf<ModeDeinterlacer>(ModeDeinterlacer);
