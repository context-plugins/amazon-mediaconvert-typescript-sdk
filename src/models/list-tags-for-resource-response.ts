import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTagsSchema, type ResourceTags } from "./resource-tags.js";

export type ListTagsForResourceResponse = {
  resourceTags?: ResourceTags;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(
    {
      resourceTags: s.optional(s.lazy(() => resourceTagsSchema)),
      _keysMap: {
        resourceTags: "ResourceTags",
      },
    },
    { additionalProperties: s.json() },
  );
