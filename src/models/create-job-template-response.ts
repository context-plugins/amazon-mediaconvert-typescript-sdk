import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateSchema, type JobTemplate } from "./job-template.js";

export type CreateJobTemplateResponse = {
  jobTemplate?: JobTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createJobTemplateResponseSchema: Schema<CreateJobTemplateResponse> =
  s.object<CreateJobTemplateResponse>(
    {
      jobTemplate: s.optional(s.lazy(() => jobTemplateSchema)),
      _keysMap: {
        jobTemplate: "JobTemplate",
      },
    },
    { additionalProperties: s.json() },
  );
