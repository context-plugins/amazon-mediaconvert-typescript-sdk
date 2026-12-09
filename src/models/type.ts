import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Min top rendition size to specify a minimum size for the highest resolution in your ABR
 * stack. * The highest resolution in your ABR stack will be equal to or greater than the value that
 * you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be
 * equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that
 * you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min
 * bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. *
 * The lowest resolution in you
 */
export const Type = {
  MinTopRenditionSize: "MIN_TOP_RENDITION_SIZE",
  MinBottomRenditionSize: "MIN_BOTTOM_RENDITION_SIZE",
  ForceIncludeRenditions: "FORCE_INCLUDE_RENDITIONS",
  AllowedRenditions: "ALLOWED_RENDITIONS",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
