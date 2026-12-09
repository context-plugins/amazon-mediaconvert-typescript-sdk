import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedRenditionSizeSchema, type AllowedRenditionSize } from "./allowed-rendition-size.js";
import {
  forceIncludeRenditionSizeSchema,
  type ForceIncludeRenditionSize,
} from "./force-include-rendition-size.js";
import { minBottomRenditionSizeSchema, type MinBottomRenditionSize } from "./min-bottom-rendition-size.js";
import { minTopRenditionSizeSchema, type MinTopRenditionSize } from "./min-top-rendition-size.js";
import { typeSchema, type Type } from "./type.js";

export type AutomatedAbrRule = {
  /**
   * When customer adds the allowed renditions rule for auto ABR ladder, they are required to add at
   * leat one rendition to allowedRenditions list
   */
  allowedRenditions?: AllowedRenditionSize[];
  /**
   * When customer adds the force include renditions rule for auto ABR ladder, they are required to
   * add at leat one rendition to forceIncludeRenditions list
   */
  forceIncludeRenditions?: ForceIncludeRenditionSize[];
  minBottomRenditionSize?: MinBottomRenditionSize;
  minTopRenditionSize?: MinTopRenditionSize;
  /**
   * Use Min top rendition size to specify a minimum size for the highest resolution in your ABR
   * stack. * The highest resolution in your ABR stack will be equal to or greater than the value
   * that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack
   * will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the
   * value that you specify for Min top rendition size must be less than, or equal to, Max
   * resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution
   * in your ABR stack. * The lowest resolution in you
   */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedAbrRuleSchema: Schema<AutomatedAbrRule> = s.object<AutomatedAbrRule>(
  {
    allowedRenditions: s.optional(s.array(s.lazy(() => allowedRenditionSizeSchema))),
    forceIncludeRenditions: s.optional(s.array(s.lazy(() => forceIncludeRenditionSizeSchema))),
    minBottomRenditionSize: s.optional(s.lazy(() => minBottomRenditionSizeSchema)),
    minTopRenditionSize: s.optional(s.lazy(() => minTopRenditionSizeSchema)),
    type: s.optional(s.lazy(() => typeSchema)),
    _keysMap: {
      allowedRenditions: "AllowedRenditions",
      forceIncludeRenditions: "ForceIncludeRenditions",
      minBottomRenditionSize: "MinBottomRenditionSize",
      minTopRenditionSize: "MinTopRenditionSize",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
