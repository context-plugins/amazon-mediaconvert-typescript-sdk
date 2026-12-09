import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the shadow cast by the captions. Leave Shadow color blank and set Style
 * passthrough to enabled to use the shadow color data from your input captions, if present.
 */
export const ShadowColor = {
  None: "NONE",
  Black: "BLACK",
  White: "WHITE",
  Auto: "AUTO",
} as const;
export type ShadowColor = (typeof ShadowColor)[keyof typeof ShadowColor] | (string & {});

export const shadowColorSchema: EnumSchema<ShadowColor> = s.enumOf<ShadowColor>(ShadowColor);
