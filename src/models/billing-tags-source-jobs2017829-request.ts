import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optionally choose a Billing tags source that AWS Billing and Cost Management will use to display
 * tags for individual output costs on any billing report that you set up. Leave blank to use the
 * default value, Job.
 */
export const BillingTagsSourceJobs2017829Request = {
  Queue: "QUEUE",
  Preset: "PRESET",
  JobTemplate: "JOB_TEMPLATE",
  Job: "JOB",
} as const;
export type BillingTagsSourceJobs2017829Request =
  | (typeof BillingTagsSourceJobs2017829Request)[keyof typeof BillingTagsSourceJobs2017829Request]
  | (string & {});

export const billingTagsSourceJobs2017829RequestSchema: EnumSchema<BillingTagsSourceJobs2017829Request> =
  s.enumOf<BillingTagsSourceJobs2017829Request>(BillingTagsSourceJobs2017829Request);
