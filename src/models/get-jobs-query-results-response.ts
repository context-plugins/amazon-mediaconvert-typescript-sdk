import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";
import {
  statusGetJobsQueryResultsResponseSchema,
  type StatusGetJobsQueryResultsResponse,
} from "./status-get-jobs-query-results-response.js";

export type GetJobsQueryResultsResponse = {
  /** List of jobs. */
  jobs?: Job[];
  /** Use this string to request the next batch of jobs via the StartJobsQuery API. */
  nextToken?: string;
  /** The status of the jobs query. */
  status?: StatusGetJobsQueryResultsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobsQueryResultsResponseSchema: Schema<GetJobsQueryResultsResponse> =
  s.object<GetJobsQueryResultsResponse>(
    {
      jobs: s.optional(s.array(s.lazy(() => jobSchema))),
      nextToken: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetJobsQueryResultsResponseSchema)),
      _keysMap: {
        jobs: "Jobs",
        nextToken: "NextToken",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
