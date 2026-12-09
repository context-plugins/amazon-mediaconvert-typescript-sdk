import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  noiseReducerFilterSettingsSchema,
  type NoiseReducerFilterSettings,
} from "./noise-reducer-filter-settings.js";
import {
  noiseReducerSpatialFilterSettingsSchema,
  type NoiseReducerSpatialFilterSettings,
} from "./noise-reducer-spatial-filter-settings.js";
import {
  noiseReducerTemporalFilterSettingsSchema,
  type NoiseReducerTemporalFilterSettings,
} from "./noise-reducer-temporal-filter-settings.js";

export type NoiseReducer = {
  /**
   * Use Noise reducer filter to select one of the following spatial image filtering functions. To
   * use this setting, you must also enable Noise reducer. * Bilateral preserves edges while
   * reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution
   * filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering
   * based on JND principles. * Temporal optimizes video quality for complex motion. * Perceptual
   * exploits perceptual masking, avoiding encoding bits spent on imperceptible detail. * None
   * disables noise reduction, including the perceptual
   */
  filter?: Filter;
  filterSettings?: NoiseReducerFilterSettings;
  spatialFilterSettings?: NoiseReducerSpatialFilterSettings;
  temporalFilterSettings?: NoiseReducerTemporalFilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noiseReducerSchema: Schema<NoiseReducer> = s.object<NoiseReducer>(
  {
    filter: s.optional(s.lazy(() => filterSchema)),
    filterSettings: s.optional(s.lazy(() => noiseReducerFilterSettingsSchema)),
    spatialFilterSettings: s.optional(s.lazy(() => noiseReducerSpatialFilterSettingsSchema)),
    temporalFilterSettings: s.optional(s.lazy(() => noiseReducerTemporalFilterSettingsSchema)),
    _keysMap: {
      filter: "Filter",
      filterSettings: "FilterSettings",
      spatialFilterSettings: "SpatialFilterSettings",
      temporalFilterSettings: "TemporalFilterSettings",
    },
  },
  { additionalProperties: s.json() },
);
