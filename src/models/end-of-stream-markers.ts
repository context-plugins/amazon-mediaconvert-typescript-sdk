import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optionally include or suppress markers at the end of your output that signal the end of the video
 * stream. To include end of stream markers: Leave blank or keep the default value, Include. To not
 * include end of stream markers: Choose Suppress. This is useful when your output will be inserted
 * into another stream.
 */
export const EndOfStreamMarkers = {
  Include: "INCLUDE",
  Suppress: "SUPPRESS",
} as const;
export type EndOfStreamMarkers = (typeof EndOfStreamMarkers)[keyof typeof EndOfStreamMarkers] | (string & {});

export const endOfStreamMarkersSchema: EnumSchema<EndOfStreamMarkers> =
  s.enumOf<EndOfStreamMarkers>(EndOfStreamMarkers);
