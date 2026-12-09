import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElementalInferenceFeedConfigurationSource = {
  /** The ARN of an Elemental Inference Feed. */
  feedArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elementalInferenceFeedConfigurationSourceSchema: Schema<ElementalInferenceFeedConfigurationSource> =
  s.object<ElementalInferenceFeedConfigurationSource>(
    {
      feedArn: s.optional(s.string()),
      _keysMap: {
        feedArn: "FeedArn",
      },
    },
    { additionalProperties: s.json() },
  );
