import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interlaceModeXavcHdIntraCbgProfileSettingsSchema,
  type InterlaceModeXavcHdIntraCbgProfileSettings,
} from "./interlace-mode-xavc-hd-intra-cbg-profile-settings.js";
import {
  xavcClassXavcHdIntraCbgProfileSettingsSchema,
  type XavcClassXavcHdIntraCbgProfileSettings,
} from "./xavc-class-xavc-hd-intra-cbg-profile-settings.js";

export type XavcHdIntraCbgProfileSettings = {
  /**
   * Choose the scan line type for the output. Keep the default value, Progressive, to create a
   * progressive output, regardless of the scan type of your input. To create an interlaced output,
   * choose Top field first or Follow, default top. Outputs that you create with this profile are
   * always top field first when they are interlaced. When you create an interlaced output, set your
   * output frame rate to 25 or 29.97.
   */
  interlaceMode?: InterlaceModeXavcHdIntraCbgProfileSettings;
  /**
   * Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same
   * class have similar image quality over the operating points that are valid for that class.
   */
  xavcClass?: XavcClassXavcHdIntraCbgProfileSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xavcHdIntraCbgProfileSettingsSchema: Schema<XavcHdIntraCbgProfileSettings> =
  s.object<XavcHdIntraCbgProfileSettings>(
    {
      interlaceMode: s.optional(s.lazy(() => interlaceModeXavcHdIntraCbgProfileSettingsSchema)),
      xavcClass: s.optional(s.lazy(() => xavcClassXavcHdIntraCbgProfileSettingsSchema)),
      _keysMap: {
        interlaceMode: "InterlaceMode",
        xavcClass: "XavcClass",
      },
    },
    { additionalProperties: s.json() },
  );
