import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type DescribeEndpointsResponse = {
  /** List of endpoints */
  endpoints?: Endpoint[];
  /** Use this string to request the next batch of endpoints. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointsResponseSchema: Schema<DescribeEndpointsResponse> =
  s.object<DescribeEndpointsResponse>(
    {
      endpoints: s.optional(s.array(s.lazy(() => endpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        endpoints: "Endpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
