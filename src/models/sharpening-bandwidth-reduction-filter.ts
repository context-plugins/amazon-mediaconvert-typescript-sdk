import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.
 * Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the
 * default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal
 * amount of sharpening, or High to apply a maximum amount of sharpening.
 */
export const SharpeningBandwidthReductionFilter = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Off: "OFF",
} as const;
export type SharpeningBandwidthReductionFilter =
  | (typeof SharpeningBandwidthReductionFilter)[keyof typeof SharpeningBandwidthReductionFilter]
  | (string & {});

export const sharpeningBandwidthReductionFilterSchema: EnumSchema<SharpeningBandwidthReductionFilter> =
  s.enumOf<SharpeningBandwidthReductionFilter>(SharpeningBandwidthReductionFilter);
