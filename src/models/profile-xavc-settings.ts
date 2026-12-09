import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the XAVC profile for this output. For more information, see the Sony documentation at
 * https://www.xavc-info.org/. Note that when you choose XAVC_HD_INTRA_CBG, MediaConvert supports
 * interlaced outputs only when they are top field first and your output frame rate is 25 or 29.97
 * fps.
 */
export const ProfileXavcSettings = {
  XavcHdIntraCbg: "XAVC_HD_INTRA_CBG",
  Xavc4KIntraCbg: "XAVC_4K_INTRA_CBG",
  Xavc4KIntraVbr: "XAVC_4K_INTRA_VBR",
  XavcHd: "XAVC_HD",
  Xavc4K: "XAVC_4K",
} as const;
export type ProfileXavcSettings =
  | (typeof ProfileXavcSettings)[keyof typeof ProfileXavcSettings]
  | (string & {});

export const profileXavcSettingsSchema: EnumSchema<ProfileXavcSettings> =
  s.enumOf<ProfileXavcSettings>(ProfileXavcSettings);
