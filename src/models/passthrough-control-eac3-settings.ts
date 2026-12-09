import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input.
 * this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and
 * non-DD+ content will have a consistent DD+ output as the system alternates between passthrough
 * and encoding.
 */
export const PassthroughControlEac3Settings = {
  WhenPossible: "WHEN_POSSIBLE",
  NoPassthrough: "NO_PASSTHROUGH",
} as const;
export type PassthroughControlEac3Settings =
  | (typeof PassthroughControlEac3Settings)[keyof typeof PassthroughControlEac3Settings]
  | (string & {});

export const passthroughControlEac3SettingsSchema: EnumSchema<PassthroughControlEac3Settings> =
  s.enumOf<PassthroughControlEac3Settings>(PassthroughControlEac3Settings);
