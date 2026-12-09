import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Noise reducer filter to select one of the following spatial image filtering functions. To use
 * this setting, you must also enable Noise reducer. * Bilateral preserves edges while reducing
 * noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. *
 * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND
 * principles. * Temporal optimizes video quality for complex motion. * Perceptual exploits
 * perceptual masking, avoiding encoding bits spent on imperceptible detail. * None disables noise
 * reduction, including the perceptual
 */
export const Filter = {
  Bilateral: "BILATERAL",
  Mean: "MEAN",
  Gaussian: "GAUSSIAN",
  Lanczos: "LANCZOS",
  Sharpen: "SHARPEN",
  Conserve: "CONSERVE",
  Spatial: "SPATIAL",
  Temporal: "TEMPORAL",
  Perceptual: "PERCEPTUAL",
  None: "NONE",
} as const;
export type Filter = (typeof Filter)[keyof typeof Filter] | (string & {});

export const filterSchema: EnumSchema<Filter> = s.enumOf<Filter>(Filter);
