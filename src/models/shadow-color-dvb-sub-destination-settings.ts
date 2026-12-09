import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the color of the shadow cast by the captions. Leave Shadow color blank and set Style
 * passthrough to enabled to use the shadow color data from your input captions, if present. Within
 * your job settings, all of your DVB-Sub settings must be identical.
 */
export const ShadowColorDvbSubDestinationSettings = {
  None: "NONE",
  Black: "BLACK",
  White: "WHITE",
  Auto: "AUTO",
} as const;
export type ShadowColorDvbSubDestinationSettings =
  | (typeof ShadowColorDvbSubDestinationSettings)[keyof typeof ShadowColorDvbSubDestinationSettings]
  | (string & {});

export const shadowColorDvbSubDestinationSettingsSchema: EnumSchema<ShadowColorDvbSubDestinationSettings> =
  s.enumOf<ShadowColorDvbSubDestinationSettings>(ShadowColorDvbSubDestinationSettings);
