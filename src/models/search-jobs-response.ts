import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type SearchJobsResponse = {
  /** List of jobs. */
  jobs?: Job[];
  /** Use this string to request the next batch of jobs. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchJobsResponseSchema: Schema<SearchJobsResponse> = s.object<SearchJobsResponse>(
  {
    jobs: s.optional(s.array(s.lazy(() => jobSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      jobs: "Jobs",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
