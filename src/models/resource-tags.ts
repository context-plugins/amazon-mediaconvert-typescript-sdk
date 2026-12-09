import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceTags = {
  /** The Amazon Resource Name (ARN) of the resource. */
  arn?: string;
  /** The tags for the resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagsSchema: Schema<ResourceTags> = s.object<ResourceTags>(
  {
    arn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      arn: "Arn",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
