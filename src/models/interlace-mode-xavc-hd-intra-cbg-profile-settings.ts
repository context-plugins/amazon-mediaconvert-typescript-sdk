import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the scan line type for the output. Keep the default value, Progressive, to create a
 * progressive output, regardless of the scan type of your input. To create an interlaced output,
 * choose Top field first or Follow, default top. Outputs that you create with this profile are
 * always top field first when they are interlaced. When you create an interlaced output, set your
 * output frame rate to 25 or 29.97.
 */
export const InterlaceModeXavcHdIntraCbgProfileSettings = {
  Progressive: "PROGRESSIVE",
  TopField: "TOP_FIELD",
  BottomField: "BOTTOM_FIELD",
  FollowTopField: "FOLLOW_TOP_FIELD",
  FollowBottomField: "FOLLOW_BOTTOM_FIELD",
} as const;
export type InterlaceModeXavcHdIntraCbgProfileSettings =
  | (typeof InterlaceModeXavcHdIntraCbgProfileSettings)[keyof typeof InterlaceModeXavcHdIntraCbgProfileSettings]
  | (string & {});

export const interlaceModeXavcHdIntraCbgProfileSettingsSchema: EnumSchema<InterlaceModeXavcHdIntraCbgProfileSettings> =
  s.enumOf<InterlaceModeXavcHdIntraCbgProfileSettings>(InterlaceModeXavcHdIntraCbgProfileSettings);
