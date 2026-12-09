import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseLayerSchema, type BaseLayer } from "./base-layer.js";
import { enhancementLayerSchema, type EnhancementLayer } from "./enhancement-layer.js";
import { rpuSchema, type Rpu } from "./rpu.js";

export type DolbyVisionMetadata = {
  /** Whether a Dolby Vision component is present in the track. */
  baseLayer?: BaseLayer;
  /** Whether a Dolby Vision component is present in the track. */
  enhancementLayer?: EnhancementLayer;
  /** The Dolby Vision level, which indicates the maximum resolution and frame rate. */
  level?: number;
  /**
   * The Dolby Vision profile, for example 5, 7, or 8. The profile determines the layer structure
   * and playback compatibility of the content.
   */
  profile?: number;
  /** Whether a Dolby Vision component is present in the track. */
  rpu?: Rpu;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dolbyVisionMetadataSchema: Schema<DolbyVisionMetadata> = s.object<DolbyVisionMetadata>(
  {
    baseLayer: s.optional(s.lazy(() => baseLayerSchema)),
    enhancementLayer: s.optional(s.lazy(() => enhancementLayerSchema)),
    level: s.optional(s.int()),
    profile: s.optional(s.int()),
    rpu: s.optional(s.lazy(() => rpuSchema)),
    _keysMap: {
      baseLayer: "BaseLayer",
      enhancementLayer: "EnhancementLayer",
      level: "Level",
      profile: "Profile",
      rpu: "Rpu",
    },
  },
  { additionalProperties: s.json() },
);
