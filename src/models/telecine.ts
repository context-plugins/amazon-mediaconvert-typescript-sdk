import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your
 * output scan type is interlaced, you can optionally enable hard telecine to create a smoother
 * picture. When you keep the default value, None, MediaConvert does a standard frame rate
 * conversion to 29.97 without doing anything with the field polarity to create a smoother picture.
 */
export const Telecine = {
  None: "NONE",
  Hard: "HARD",
} as const;
export type Telecine = (typeof Telecine)[keyof typeof Telecine] | (string & {});

export const telecineSchema: EnumSchema<Telecine> = s.enumOf<Telecine>(Telecine);
