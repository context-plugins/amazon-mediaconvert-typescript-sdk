import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderSearchJobs = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type OrderSearchJobs = (typeof OrderSearchJobs)[keyof typeof OrderSearchJobs] | (string & {});

export const orderSearchJobsSchema: EnumSchema<OrderSearchJobs> = s.enumOf<OrderSearchJobs>(OrderSearchJobs);
