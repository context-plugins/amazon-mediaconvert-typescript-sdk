import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to apply input filtering to improve the video quality of your input. To apply
 * filtering depending on your input type and quality: Choose Auto. To apply no filtering: Choose
 * Disable. To apply filtering regardless of your input type and quality: Choose Force. When you do,
 * you must also specify a value for Filter strength.
 */
export const FilterEnable = {
  Auto: "AUTO",
  Disable: "DISABLE",
  Force: "FORCE",
} as const;
export type FilterEnable = (typeof FilterEnable)[keyof typeof FilterEnable] | (string & {});

export const filterEnableSchema: EnumSchema<FilterEnable> = s.enumOf<FilterEnable>(FilterEnable);
