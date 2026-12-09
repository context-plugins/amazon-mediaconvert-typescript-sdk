import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to WHEN_POSSIBLE, input AAC audio will be passed through if it is present on the input.
 * This detection is dynamic over the life of the transcode. Inputs that alternate between AAC and
 * non-AAC content will have a consistent AAC output as the system alternates between passthrough
 * and encoding.
 */
export const PassthroughControl = {
  WhenPossible: "WHEN_POSSIBLE",
  NoPassthrough: "NO_PASSTHROUGH",
} as const;
export type PassthroughControl = (typeof PassthroughControl)[keyof typeof PassthroughControl] | (string & {});

export const passthroughControlSchema: EnumSchema<PassthroughControl> =
  s.enumOf<PassthroughControl>(PassthroughControl);
