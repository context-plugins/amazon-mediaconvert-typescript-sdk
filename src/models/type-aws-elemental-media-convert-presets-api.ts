import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A preset can be of two types: system or custom. System or built-in preset can't be modified or
 * deleted by the user.
 */
export const TypeAwsElementalMediaConvertPresetsApi = {
  System: "SYSTEM",
  Custom: "CUSTOM",
} as const;
export type TypeAwsElementalMediaConvertPresetsApi =
  | (typeof TypeAwsElementalMediaConvertPresetsApi)[keyof typeof TypeAwsElementalMediaConvertPresetsApi]
  | (string & {});

export const typeAwsElementalMediaConvertPresetsApiSchema: EnumSchema<TypeAwsElementalMediaConvertPresetsApi> =
  s.enumOf<TypeAwsElementalMediaConvertPresetsApi>(TypeAwsElementalMediaConvertPresetsApi);
