import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tags2017829RequestTagResource = {
  /**
   * The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET
   * request with the resource name.
   */
  arn: string;
  /**
   * The tags that you want to add to the resource. You can tag resources with a key-value pair or
   * with only a key.
   */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tags2017829RequestTagResourceSchema: Schema<Tags2017829RequestTagResource> =
  s.object<Tags2017829RequestTagResource>(
    {
      arn: s.string(),
      tags: s.record(s.string(), s.string()),
      _keysMap: {
        arn: "Arn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
