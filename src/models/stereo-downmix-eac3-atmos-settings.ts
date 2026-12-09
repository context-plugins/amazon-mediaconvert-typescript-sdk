import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose how the service does stereo downmixing. Default value: Not indicated Related setting: To
 * have MediaConvert use this value, keep the default value, Custom for the setting Downmix control.
 * Otherwise, MediaConvert ignores Stereo downmix.
 */
export const StereoDownmixEac3AtmosSettings = {
  NotIndicated: "NOT_INDICATED",
  Stereo: "STEREO",
  Surround: "SURROUND",
  Dpl2: "DPL2",
} as const;
export type StereoDownmixEac3AtmosSettings =
  | (typeof StereoDownmixEac3AtmosSettings)[keyof typeof StereoDownmixEac3AtmosSettings]
  | (string & {});

export const stereoDownmixEac3AtmosSettingsSchema: EnumSchema<StereoDownmixEac3AtmosSettings> =
  s.enumOf<StereoDownmixEac3AtmosSettings>(StereoDownmixEac3AtmosSettings);
