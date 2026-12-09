import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerAwsElementalMediaConvertOperationsApiSchema,
  type ContainerAwsElementalMediaConvertOperationsApi,
} from "./container-aws-elemental-media-convert-operations-api.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { trackMappingSchema, type TrackMapping } from "./track-mapping.js";

export type ProbeResult = {
  container?: ContainerAwsElementalMediaConvertOperationsApi;
  metadata?: Metadata;
  /** An array containing track mapping information. */
  trackMappings?: TrackMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const probeResultSchema: Schema<ProbeResult> = s.object<ProbeResult>(
  {
    container: s.optional(s.lazy(() => containerAwsElementalMediaConvertOperationsApiSchema)),
    metadata: s.optional(s.lazy(() => metadataSchema)),
    trackMappings: s.optional(s.array(s.lazy(() => trackMappingSchema))),
    _keysMap: {
      container: "Container",
      metadata: "Metadata",
      trackMappings: "TrackMappings",
    },
  },
  { additionalProperties: s.json() },
);
