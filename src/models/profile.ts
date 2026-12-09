import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the MXF profile, also called shim, for this output. To automatically select a profile
 * according to your output video codec and resolution, leave blank. For a list of codecs supported
 * with each MXF profile, see
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html.
 * For more information about the automatic selection behavior, see
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.
 */
export const Profile = {
  D10: "D_10",
  Xdcam: "XDCAM",
  Op1A: "OP1A",
  Xavc: "XAVC",
  XdcamRdd9: "XDCAM_RDD9",
} as const;
export type Profile = (typeof Profile)[keyof typeof Profile] | (string & {});

export const profileSchema: EnumSchema<Profile> = s.enumOf<Profile>(Profile);
