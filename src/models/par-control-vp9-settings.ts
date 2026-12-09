import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Specify how the service determines the pixel aspect ratio for this output. The default
 * behavior is to use the same pixel aspect ratio as your input video.
 */
export const ParControlVp9Settings = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type ParControlVp9Settings =
  | (typeof ParControlVp9Settings)[keyof typeof ParControlVp9Settings]
  | (string & {});

export const parControlVp9SettingsSchema: EnumSchema<ParControlVp9Settings> =
  s.enumOf<ParControlVp9Settings>(ParControlVp9Settings);
