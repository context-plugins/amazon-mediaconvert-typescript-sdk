import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { xavcClassSchema, type XavcClass } from "./xavc-class.js";

export type Xavc4KIntraCbgProfileSettings = {
  /**
   * Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same
   * class have similar image quality over the operating points that are valid for that class.
   */
  xavcClass?: XavcClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xavc4KIntraCbgProfileSettingsSchema: Schema<Xavc4KIntraCbgProfileSettings> =
  s.object<Xavc4KIntraCbgProfileSettings>(
    {
      xavcClass: s.optional(s.lazy(() => xavcClassSchema)),
      _keysMap: {
        xavcClass: "XavcClass",
      },
    },
    { additionalProperties: s.json() },
  );
