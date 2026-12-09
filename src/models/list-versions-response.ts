import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobEngineVersionSchema, type JobEngineVersion } from "./job-engine-version.js";

export type ListVersionsResponse = {
  /**
   * Optional. Use this string, provided with the response to a previous request, to request the
   * next batch of Job engine versions.
   */
  nextToken?: string;
  /** Retrieve a JSON array of all available Job engine versions and the date they expire. */
  versions?: JobEngineVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVersionsResponseSchema: Schema<ListVersionsResponse> = s.object<ListVersionsResponse>(
  {
    nextToken: s.optional(s.string()),
    versions: s.optional(s.array(s.lazy(() => jobEngineVersionSchema))),
    _keysMap: {
      nextToken: "NextToken",
      versions: "Versions",
    },
  },
  { additionalProperties: s.json() },
);
