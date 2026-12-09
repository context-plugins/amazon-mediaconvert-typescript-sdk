import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same
 * class have similar image quality over the operating points that are valid for that class.
 */
export const XavcClassXavc4KIntraVbrProfileSettings = {
  Class100: "CLASS_100",
  Class300: "CLASS_300",
  Class480: "CLASS_480",
} as const;
export type XavcClassXavc4KIntraVbrProfileSettings =
  | (typeof XavcClassXavc4KIntraVbrProfileSettings)[keyof typeof XavcClassXavc4KIntraVbrProfileSettings]
  | (string & {});

export const xavcClassXavc4KIntraVbrProfileSettingsSchema: EnumSchema<XavcClassXavc4KIntraVbrProfileSettings> =
  s.enumOf<XavcClassXavc4KIntraVbrProfileSettings>(XavcClassXavc4KIntraVbrProfileSettings);
