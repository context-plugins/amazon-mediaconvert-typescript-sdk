import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the jobs query. */
export const StatusGetJobsQueryResultsResponse = {
  Submitted: "SUBMITTED",
  Progressing: "PROGRESSING",
  Complete: "COMPLETE",
  Error: "ERROR",
} as const;
export type StatusGetJobsQueryResultsResponse =
  | (typeof StatusGetJobsQueryResultsResponse)[keyof typeof StatusGetJobsQueryResultsResponse]
  | (string & {});

export const statusGetJobsQueryResultsResponseSchema: EnumSchema<StatusGetJobsQueryResultsResponse> =
  s.enumOf<StatusGetJobsQueryResultsResponse>(StatusGetJobsQueryResultsResponse);
