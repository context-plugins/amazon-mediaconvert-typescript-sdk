import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This field applies only if the Streams > Advanced > Framerate field is set to 29.970. This field
 * works with the Streams > Advanced > Preprocessors > Deinterlacer field and the Streams > Advanced
 * > Interlaced Mode field to identify the scan type for the output: Progressive, Interlaced, Hard
 * Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces
 * 23.976; the player converts this output to 29.97i.
 */
export const TelecineH265Settings = {
  None: "NONE",
  Soft: "SOFT",
  Hard: "HARD",
} as const;
export type TelecineH265Settings =
  | (typeof TelecineH265Settings)[keyof typeof TelecineH265Settings]
  | (string & {});

export const telecineH265SettingsSchema: EnumSchema<TelecineH265Settings> =
  s.enumOf<TelecineH265Settings>(TelecineH265Settings);
