import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay
 * per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding
 * capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing
 * requires a 12-month commitment. When you use the API to create a queue, the default is on-demand.
 */
export const PricingPlanQueues2017829Request = {
  OnDemand: "ON_DEMAND",
  Reserved: "RESERVED",
} as const;
export type PricingPlanQueues2017829Request =
  | (typeof PricingPlanQueues2017829Request)[keyof typeof PricingPlanQueues2017829Request]
  | (string & {});

export const pricingPlanQueues2017829RequestSchema: EnumSchema<PricingPlanQueues2017829Request> =
  s.enumOf<PricingPlanQueues2017829Request>(PricingPlanQueues2017829Request);
