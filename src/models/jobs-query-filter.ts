import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchema, type Key } from "./key.js";

export type JobsQueryFilter = {
  /**
   * Specify job details to filter for while performing a jobs query. You specify these filters as
   * part of a key-value pair within the JobsQueryFilter array. The following list describes which
   * keys are available and their possible values: * queue - Your Queue's name or ARN. * status -
   * Your job's status. (SUBMITTED | PROGRESSING | COMPLETE | CANCELED | ERROR) * fileInput - Your
   * input file URL, or partial input file name. * jobEngineVersionRequested - The Job engine
   * version that you requested for your job. Valid versions are in a YYYY-MM-DD format. *
   * jobEngineVersionUsed - The Job engine version that
   */
  key?: Key;
  /** A list of values associated with a JobsQueryFilterKey. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsQueryFilterSchema: Schema<JobsQueryFilter> = s.object<JobsQueryFilter>(
  {
    key: s.optional(s.lazy(() => keySchema)),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      key: "Key",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
