import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose how the service does stereo downmixing. This setting only applies if you keep the default
 * value of 3/2 - L, R, C, Ls, Rs for the setting Coding mode. If you choose a different value for
 * Coding mode, the service ignores Stereo downmix.
 */
export const StereoDownmixEac3Settings = {
  NotIndicated: "NOT_INDICATED",
  LoRo: "LO_RO",
  LtRt: "LT_RT",
  Dpl2: "DPL2",
} as const;
export type StereoDownmixEac3Settings =
  | (typeof StereoDownmixEac3Settings)[keyof typeof StereoDownmixEac3Settings]
  | (string & {});

export const stereoDownmixEac3SettingsSchema: EnumSchema<StereoDownmixEac3Settings> =
  s.enumOf<StereoDownmixEac3Settings>(StereoDownmixEac3Settings);
