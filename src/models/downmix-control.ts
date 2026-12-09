import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether MediaConvert should use any downmix metadata from your input file. Keep the
 * default value, Custom to provide downmix values in your job settings. Choose Follow source to use
 * the metadata from your input. Related settings--Use these settings to specify your downmix
 * values: Left only/Right only surround, Left total/Right total surround, Left total/Right total
 * center, Left only/Right only center, and Stereo downmix. When you keep Custom for Downmix control
 * and you don't specify values for the related settings, MediaConvert uses default values for those
 * settings.
 */
export const DownmixControl = {
  Specified: "SPECIFIED",
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
} as const;
export type DownmixControl = (typeof DownmixControl)[keyof typeof DownmixControl] | (string & {});

export const downmixControlSchema: EnumSchema<DownmixControl> = s.enumOf<DownmixControl>(DownmixControl);
