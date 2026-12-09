import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the
 * same class have similar image quality over the operating points that are valid for that class.
 */
export const BitrateClassXavcHdProfileSettings = {
  BitrateClass25: "BITRATE_CLASS_25",
  BitrateClass35: "BITRATE_CLASS_35",
  BitrateClass50: "BITRATE_CLASS_50",
} as const;
export type BitrateClassXavcHdProfileSettings =
  | (typeof BitrateClassXavcHdProfileSettings)[keyof typeof BitrateClassXavcHdProfileSettings]
  | (string & {});

export const bitrateClassXavcHdProfileSettingsSchema: EnumSchema<BitrateClassXavcHdProfileSettings> =
  s.enumOf<BitrateClassXavcHdProfileSettings>(BitrateClassXavcHdProfileSettings);
