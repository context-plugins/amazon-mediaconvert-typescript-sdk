import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the Unit type to use when you enter a value for X position, Y position, Width, or Height.
 * You can choose Pixels or Percentage. Leave blank to use the default value, Pixels.
 */
export const Unit = {
  Pixels: "PIXELS",
  Percentage: "PERCENTAGE",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

export const unitSchema: EnumSchema<Unit> = s.enumOf<Unit>(Unit);
