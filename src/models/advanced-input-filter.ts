import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use to remove noise, blocking, blurriness, or ringing from your input as a pre-filter step before
 * encoding. The Advanced input filter removes more types of compression artifacts and is an
 * improvement when compared to basic Deblock and Denoise filters. To remove video compression
 * artifacts from your input and improve the video quality: Choose Enabled. Additionally, this
 * filter can help increase the video quality of your output relative to its bitrate, since noisy
 * inputs are more complex and require more bits to encode. To help restore loss of detail after
 * applying the filter, you can optionally
 */
export const AdvancedInputFilter = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AdvancedInputFilter =
  | (typeof AdvancedInputFilter)[keyof typeof AdvancedInputFilter]
  | (string & {});

export const advancedInputFilterSchema: EnumSchema<AdvancedInputFilter> =
  s.enumOf<AdvancedInputFilter>(AdvancedInputFilter);
