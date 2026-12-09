import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elementalInferenceFeedConfigurationSourceSchema,
  type ElementalInferenceFeedConfigurationSource,
} from "./elemental-inference-feed-configuration-source.js";

export type ElementalInferenceSettings = {
  feedConfigurationSource?: ElementalInferenceFeedConfigurationSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elementalInferenceSettingsSchema: Schema<ElementalInferenceSettings> =
  s.object<ElementalInferenceSettings>(
    {
      feedConfigurationSource: s.optional(s.lazy(() => elementalInferenceFeedConfigurationSourceSchema)),
      _keysMap: {
        feedConfigurationSource: "FeedConfigurationSource",
      },
    },
    { additionalProperties: s.json() },
  );
