import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type Endpoints2017829Request = {
  /** Optional. Max number of endpoints, up to twenty, that will be returned at one time. */
  maxResults?: number;
  /**
   * Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your
   * endpoints if any exist, or to create an endpoint for you and return it if one doesn't already
   * exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.
   */
  mode?: Mode;
  /**
   * Use this string, provided with the response to a previous request, to request the next batch of
   * endpoints.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpoints2017829RequestSchema: Schema<Endpoints2017829Request> =
  s.object<Endpoints2017829Request>(
    {
      maxResults: s.optional(s.int()),
      mode: s.optional(s.lazy(() => modeSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        maxResults: "MaxResults",
        mode: "Mode",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
