import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same
 * class have similar image quality over the operating points that are valid for that class.
 */
export const XavcClassXavcHdIntraCbgProfileSettings = {
  Class50: "CLASS_50",
  Class100: "CLASS_100",
  Class200: "CLASS_200",
} as const;
export type XavcClassXavcHdIntraCbgProfileSettings =
  | (typeof XavcClassXavcHdIntraCbgProfileSettings)[keyof typeof XavcClassXavcHdIntraCbgProfileSettings]
  | (string & {});

export const xavcClassXavcHdIntraCbgProfileSettingsSchema: EnumSchema<XavcClassXavcHdIntraCbgProfileSettings> =
  s.enumOf<XavcClassXavcHdIntraCbgProfileSettings>(XavcClassXavcHdIntraCbgProfileSettings);
