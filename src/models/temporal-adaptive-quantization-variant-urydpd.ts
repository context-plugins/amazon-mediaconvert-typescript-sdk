import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Keep the default value, Enabled, to adjust quantization within each frame based on temporal
 * variation of content complexity. When you enable this feature, the encoder uses fewer bits on
 * areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that
 * move a lot. For example, this feature improves the readability of text tickers on newscasts and
 * scoreboards on sports matches. Enabling this feature will almost always improve your video
 * quality. Note, though, that this feature doesn't take into account where the viewer's attention
 * is likely to be. If viewers are l
 */
export const TemporalAdaptiveQuantizationVariantUrydpd = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type TemporalAdaptiveQuantizationVariantUrydpd =
  | (typeof TemporalAdaptiveQuantizationVariantUrydpd)[keyof typeof TemporalAdaptiveQuantizationVariantUrydpd]
  | (string & {});

export const temporalAdaptiveQuantizationVariantUrydpdSchema: EnumSchema<TemporalAdaptiveQuantizationVariantUrydpd> =
  s.enumOf<TemporalAdaptiveQuantizationVariantUrydpd>(TemporalAdaptiveQuantizationVariantUrydpd);
