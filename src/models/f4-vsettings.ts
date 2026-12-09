import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moovPlacementSchema, type MoovPlacement } from "./moov-placement.js";

export type F4VSettings = {
  /**
   * To place the MOOV atom at the beginning of your output, which is useful for progressive
   * downloading: Leave blank or choose Progressive download. To place the MOOV at the end of your
   * output: Choose Normal.
   */
  moovPlacement?: MoovPlacement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const f4VSettingsSchema: Schema<F4VSettings> = s.object<F4VSettings>(
  {
    moovPlacement: s.optional(s.lazy(() => moovPlacementSchema)),
    _keysMap: {
      moovPlacement: "MoovPlacement",
    },
  },
  { additionalProperties: s.json() },
);
