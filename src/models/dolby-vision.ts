import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compatibilitySchema, type Compatibility } from "./compatibility.js";
import {
  dolbyVisionLevel6MetadataSchema,
  type DolbyVisionLevel6Metadata,
} from "./dolby-vision-level6-metadata.js";
import { l6ModeSchema, type L6Mode } from "./l6-mode.js";
import { mappingSchema, type Mapping } from "./mapping.js";
import { profileDolbyVisionSchema, type ProfileDolbyVision } from "./profile-dolby-vision.js";

export type DolbyVision = {
  /**
   * When you set Compatibility mapping to Duplicate Stream, DolbyVision streams that have a
   * backward compatible base layer (e.g., DolbyVision 8.1) will cause a duplicate stream to be
   * signaled in the manifest as a duplicate stream. When you set Compatibility mapping to
   * Supplemntal Codecs, DolbyVision streams that have a backward compatible base layer (e.g.,
   * DolbyVision 8.1) will cause the associate stream in the manifest to include a
   * SUPPLEMENTAL_CODECS property.
   */
  compatibility?: Compatibility;
  l6Metadata?: DolbyVisionLevel6Metadata;
  /**
   * Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL
   * properies.
   */
  l6Mode?: L6Mode;
  /**
   * Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to
   * None, content mapping is not applied to the HDR10-compatible signal. Depending on the source
   * peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content
   * mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by
   * applying static content mapping to the source. This mode is speed-optimized for PQ10 sources
   * with metadata that is created from analysis. For graded Dolby Vision content, be aware that
   * creative intent might not be guaranteed with
   */
  mapping?: Mapping;
  /**
   * Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision
   * metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color
   * space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in
   * your output. Your input must include Dolby Vision metadata.
   */
  profile?: ProfileDolbyVision;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dolbyVisionSchema: Schema<DolbyVision> = s.object<DolbyVision>(
  {
    compatibility: s.optional(s.lazy(() => compatibilitySchema)),
    l6Metadata: s.optional(s.lazy(() => dolbyVisionLevel6MetadataSchema)),
    l6Mode: s.optional(s.lazy(() => l6ModeSchema)),
    mapping: s.optional(s.lazy(() => mappingSchema)),
    profile: s.optional(s.lazy(() => profileDolbyVisionSchema)),
    _keysMap: {
      compatibility: "Compatibility",
      l6Metadata: "L6Metadata",
      l6Mode: "L6Mode",
      mapping: "Mapping",
      profile: "Profile",
    },
  },
  { additionalProperties: s.json() },
);
