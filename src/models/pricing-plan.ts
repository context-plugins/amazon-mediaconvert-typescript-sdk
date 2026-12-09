import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay
 * per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding
 * capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing
 * requires a 12-month commitment.
 */
export const PricingPlan = {
  OnDemand: "ON_DEMAND",
  Reserved: "RESERVED",
} as const;
export type PricingPlan = (typeof PricingPlan)[keyof typeof PricingPlan] | (string & {});

export const pricingPlanSchema: EnumSchema<PricingPlan> = s.enumOf<PricingPlan>(PricingPlan);
