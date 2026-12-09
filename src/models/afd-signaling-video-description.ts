import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling to specify
 * whether the service includes AFD values in the output video data and what those values are. *
 * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values
 * and instead encode the value specified in the job. * Choose Auto to calculate output AFD values
 * based on the input AFD scaler data.
 */
export const AfdSignalingVideoDescription = {
  None: "NONE",
  Auto: "AUTO",
  Fixed: "FIXED",
} as const;
export type AfdSignalingVideoDescription =
  | (typeof AfdSignalingVideoDescription)[keyof typeof AfdSignalingVideoDescription]
  | (string & {});

export const afdSignalingVideoDescriptionSchema: EnumSchema<AfdSignalingVideoDescription> =
  s.enumOf<AfdSignalingVideoDescription>(AfdSignalingVideoDescription);
