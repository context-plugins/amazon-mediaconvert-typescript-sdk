import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedManagementStateSchema, type FeedManagementState } from "./feed-management-state.js";

export type ElementalInferenceFeed = {
  /** The ARN of an AWS Elemental Inference Feed. */
  arn?: string;
  /** Elemental Inference Feed management state. */
  feedManagementState?: FeedManagementState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elementalInferenceFeedSchema: Schema<ElementalInferenceFeed> = s.object<ElementalInferenceFeed>(
  {
    arn: s.optional(s.string()),
    feedManagementState: s.optional(s.lazy(() => feedManagementStateSchema)),
    _keysMap: {
      arn: "Arn",
      feedManagementState: "FeedManagementState",
    },
  },
  { additionalProperties: s.json() },
);
