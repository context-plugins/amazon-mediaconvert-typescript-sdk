import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type CreateJobResponse = {
  job?: Job;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createJobResponseSchema: Schema<CreateJobResponse> = s.object<CreateJobResponse>(
  {
    job: s.optional(s.lazy(() => jobSchema)),
    _keysMap: {
      job: "Job",
    },
  },
  { additionalProperties: s.json() },
);
