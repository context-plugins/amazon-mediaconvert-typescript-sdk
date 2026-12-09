import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A job template can be of two types: system or custom. System or built-in job templates can't be
 * modified or deleted by the user.
 */
export const TypeJobTemplate = {
  System: "SYSTEM",
  Custom: "CUSTOM",
} as const;
export type TypeJobTemplate = (typeof TypeJobTemplate)[keyof typeof TypeJobTemplate] | (string & {});

export const typeJobTemplateSchema: EnumSchema<TypeJobTemplate> = s.enumOf<TypeJobTemplate>(TypeJobTemplate);
