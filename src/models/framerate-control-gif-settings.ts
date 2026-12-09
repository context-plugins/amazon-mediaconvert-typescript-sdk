import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you are using the console, use the Framerate setting to specify the frame rate for this
 * output. If you want to keep the same frame rate as the input video, choose Follow source. If you
 * want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom.
 * The framerates shown in the dropdown list are decimal approximations of fractions. If you choose
 * Custom, specify your frame rate as a fraction. If you are creating your transcoding job
 * specification as a JSON file without the console, use FramerateControl to specify which value the
 * service uses for the frame rate fo
 */
export const FramerateControlGifSettings = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type FramerateControlGifSettings =
  | (typeof FramerateControlGifSettings)[keyof typeof FramerateControlGifSettings]
  | (string & {});

export const framerateControlGifSettingsSchema: EnumSchema<FramerateControlGifSettings> =
  s.enumOf<FramerateControlGifSettings>(FramerateControlGifSettings);
