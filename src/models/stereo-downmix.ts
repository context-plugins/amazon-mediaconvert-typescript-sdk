import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the preferred stereo downmix method. This setting tells the decoder how to downmix
 * multi-channel audio to stereo during playback.
 */
export const StereoDownmix = {
  NotIndicated: "NOT_INDICATED",
  LoRo: "LO_RO",
  LtRt: "LT_RT",
  Dpl2: "DPL2",
} as const;
export type StereoDownmix = (typeof StereoDownmix)[keyof typeof StereoDownmix] | (string & {});

export const stereoDownmixSchema: EnumSchema<StereoDownmix> = s.enumOf<StereoDownmix>(StereoDownmix);
