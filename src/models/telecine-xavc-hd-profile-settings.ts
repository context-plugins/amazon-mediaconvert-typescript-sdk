import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless you set Frame rate (framerateNumerator divided by
 * framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard. Otherwise, keep
 * the default value None. For more information, see
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.
 */
export const TelecineXavcHdProfileSettings = {
  None: "NONE",
  Hard: "HARD",
} as const;
export type TelecineXavcHdProfileSettings =
  | (typeof TelecineXavcHdProfileSettings)[keyof typeof TelecineXavcHdProfileSettings]
  | (string & {});

export const telecineXavcHdProfileSettingsSchema: EnumSchema<TelecineXavcHdProfileSettings> =
  s.enumOf<TelecineXavcHdProfileSettings>(TelecineXavcHdProfileSettings);
