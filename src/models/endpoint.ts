import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Endpoint = {
  /** URL of endpoint */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    url: s.optional(s.string()),
    _keysMap: {
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
