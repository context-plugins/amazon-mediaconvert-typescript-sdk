import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tags2017829Request = {
  /** The keys of the tags that you want to remove from the resource. */
  tagKeys?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tags2017829RequestSchema: Schema<Tags2017829Request> = s.object<Tags2017829Request>(
  {
    tagKeys: s.optional(s.array(s.string())),
    _keysMap: {
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
