import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sharpeningBandwidthReductionFilterSchema,
  type SharpeningBandwidthReductionFilter,
} from "./sharpening-bandwidth-reduction-filter.js";
import { strengthSchema, type Strength } from "./strength.js";

export type BandwidthReductionFilter = {
  /**
   * Optionally specify the level of sharpening to apply when you use the Bandwidth reduction
   * filter. Sharpening adds contrast to the edges of your video content and can reduce softness.
   * Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a
   * minimal amount of sharpening, or High to apply a maximum amount of sharpening.
   */
  sharpening?: SharpeningBandwidthReductionFilter;
  /**
   * Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that
   * you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in
   * video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth
   * reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that
   * High may incur a slight increase in the softness of your output.
   */
  strength?: Strength;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bandwidthReductionFilterSchema: Schema<BandwidthReductionFilter> =
  s.object<BandwidthReductionFilter>(
    {
      sharpening: s.optional(s.lazy(() => sharpeningBandwidthReductionFilterSchema)),
      strength: s.optional(s.lazy(() => strengthSchema)),
      _keysMap: {
        sharpening: "Sharpening",
        strength: "Strength",
      },
    },
    { additionalProperties: s.json() },
  );
