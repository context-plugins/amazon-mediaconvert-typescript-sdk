import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you are using the console, use the Frame rate setting to specify the frame rate for this
 * output. If you want to keep the same frame rate as the input video, choose Follow source. If you
 * want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates
 * shown in the dropdown list are decimal approximations of fractions.
 */
export const FramerateControlXavcSettings = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type FramerateControlXavcSettings =
  | (typeof FramerateControlXavcSettings)[keyof typeof FramerateControlXavcSettings]
  | (string & {});

export const framerateControlXavcSettingsSchema: EnumSchema<FramerateControlXavcSettings> =
  s.enumOf<FramerateControlXavcSettings>(FramerateControlXavcSettings);
