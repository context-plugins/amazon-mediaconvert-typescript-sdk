import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental
 * MediaConvert costs on any billing report that you set up.
 */
export const BillingTagsSource = {
  Queue: "QUEUE",
  Preset: "PRESET",
  JobTemplate: "JOB_TEMPLATE",
  Job: "JOB",
} as const;
export type BillingTagsSource = (typeof BillingTagsSource)[keyof typeof BillingTagsSource] | (string & {});

export const billingTagsSourceSchema: EnumSchema<BillingTagsSource> =
  s.enumOf<BillingTagsSource>(BillingTagsSource);
