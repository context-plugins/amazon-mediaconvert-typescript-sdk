import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { elementalInferenceFeedSchema, type ElementalInferenceFeed } from "./elemental-inference-feed.js";
import { featureSchema, type Feature } from "./feature.js";

export type ElementalInferenceConfiguration = {
  /** A list of Elemental Inference features used in this job. */
  features?: Feature[];
  /** A list of Elemental Inference feeds created during this job. */
  feeds?: ElementalInferenceFeed[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elementalInferenceConfigurationSchema: Schema<ElementalInferenceConfiguration> =
  s.object<ElementalInferenceConfiguration>(
    {
      features: s.optional(s.array(s.lazy(() => featureSchema))),
      feeds: s.optional(s.array(s.lazy(() => elementalInferenceFeedSchema))),
      _keysMap: {
        features: "Features",
        feeds: "Feeds",
      },
    },
    { additionalProperties: s.json() },
  );
