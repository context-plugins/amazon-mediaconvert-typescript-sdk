import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2
 * coding mode.
 */
export const AttenuationControl = {
  Attenuate3Db: "ATTENUATE_3_DB",
  None: "NONE",
} as const;
export type AttenuationControl = (typeof AttenuationControl)[keyof typeof AttenuationControl] | (string & {});

export const attenuationControlSchema: EnumSchema<AttenuationControl> =
  s.enumOf<AttenuationControl>(AttenuationControl);
