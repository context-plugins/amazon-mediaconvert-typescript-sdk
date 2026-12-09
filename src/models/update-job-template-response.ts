import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateSchema, type JobTemplate } from "./job-template.js";

export type UpdateJobTemplateResponse = {
  jobTemplate?: JobTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateJobTemplateResponseSchema: Schema<UpdateJobTemplateResponse> =
  s.object<UpdateJobTemplateResponse>(
    {
      jobTemplate: s.optional(s.lazy(() => jobTemplateSchema)),
      _keysMap: {
        jobTemplate: "JobTemplate",
      },
    },
    { additionalProperties: s.json() },
  );
