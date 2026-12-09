import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  xavcClassXavc4KIntraVbrProfileSettingsSchema,
  type XavcClassXavc4KIntraVbrProfileSettings,
} from "./xavc-class-xavc4-kintra-vbr-profile-settings.js";

export type Xavc4KIntraVbrProfileSettings = {
  /**
   * Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same
   * class have similar image quality over the operating points that are valid for that class.
   */
  xavcClass?: XavcClassXavc4KIntraVbrProfileSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xavc4KIntraVbrProfileSettingsSchema: Schema<Xavc4KIntraVbrProfileSettings> =
  s.object<Xavc4KIntraVbrProfileSettings>(
    {
      xavcClass: s.optional(s.lazy(() => xavcClassXavc4KIntraVbrProfileSettingsSchema)),
      _keysMap: {
        xavcClass: "XavcClass",
      },
    },
    { additionalProperties: s.json() },
  );
