import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use the Framerate setting to specify the frame rate for this output. If you want to keep the same
 * frame rate as the input video, choose Follow source. If you want to do frame rate conversion,
 * choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown
 * list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a
 * fraction.
 */
export const FramerateControl = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type FramerateControl = (typeof FramerateControl)[keyof typeof FramerateControl] | (string & {});

export const framerateControlSchema: EnumSchema<FramerateControl> =
  s.enumOf<FramerateControl>(FramerateControl);
