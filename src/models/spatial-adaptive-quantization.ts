import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Keep the default value, Enabled, to adjust quantization within each frame based on spatial
 * variation of content complexity. When you enable this feature, the encoder uses fewer bits on
 * areas that can sustain more distortion with no noticeable visual degradation and uses more bits
 * on areas where any small distortion will be noticeable. For example, complex textured blocks are
 * encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this
 * feature will almost always improve your video quality. Note, though, that this feature doesn't
 * take into account where the viewer
 */
export const SpatialAdaptiveQuantization = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SpatialAdaptiveQuantization =
  | (typeof SpatialAdaptiveQuantization)[keyof typeof SpatialAdaptiveQuantization]
  | (string & {});

export const spatialAdaptiveQuantizationSchema: EnumSchema<SpatialAdaptiveQuantization> =
  s.enumOf<SpatialAdaptiveQuantization>(SpatialAdaptiveQuantization);
