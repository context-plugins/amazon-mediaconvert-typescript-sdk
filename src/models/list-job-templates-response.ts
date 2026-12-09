import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTemplateSchema, type JobTemplate } from "./job-template.js";

export type ListJobTemplatesResponse = {
  /** List of Job templates. */
  jobTemplates?: JobTemplate[];
  /** Use this string to request the next batch of job templates. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobTemplatesResponseSchema: Schema<ListJobTemplatesResponse> =
  s.object<ListJobTemplatesResponse>(
    {
      jobTemplates: s.optional(s.array(s.lazy(() => jobTemplateSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        jobTemplates: "JobTemplates",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
