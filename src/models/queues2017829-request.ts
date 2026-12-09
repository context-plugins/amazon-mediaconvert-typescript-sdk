import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pricingPlanQueues2017829RequestSchema,
  type PricingPlanQueues2017829Request,
} from "./pricing-plan-queues2017829-request.js";
import { reservationPlanSettingsSchema, type ReservationPlanSettings } from "./reservation-plan-settings.js";
import {
  statusQueues2017829RequestSchema,
  type StatusQueues2017829Request,
} from "./status-queues2017829-request.js";

export type Queues2017829Request = {
  /**
   * Specify the maximum number of jobs your queue can process concurrently. For on-demand queues,
   * the value you enter is constrained by your service quotas for Maximum concurrent jobs, per
   * on-demand queue and Maximum concurrent jobs, per account. For reserved queues, specify the
   * number of jobs you can process concurrently in your reservation plan instead.
   */
  concurrentJobs?: number;
  /** Optional. A description of the queue that you are creating. */
  description?: string;
  /**
   * Specify the maximum number of Elemental Inference feeds MediaConvert can process concurrently.
   */
  maximumConcurrentFeeds?: number;
  /** The name of the queue that you are creating. */
  name: string;
  /**
   * Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you
   * pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding
   * capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing
   * requires a 12-month commitment. When you use the API to create a queue, the default is
   * on-demand.
   */
  pricingPlan?: PricingPlanQueues2017829Request;
  reservationPlanSettings?: ReservationPlanSettings;
  /**
   * Initial state of the queue. If you create a paused queue, then jobs in that queue won't begin.
   */
  status?: StatusQueues2017829Request;
  /**
   * The tags that you want to add to the resource. You can tag resources with a key-value pair or
   * with only a key.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queues2017829RequestSchema: Schema<Queues2017829Request> = s.object<Queues2017829Request>(
  {
    concurrentJobs: s.optional(s.int()),
    description: s.optional(s.string()),
    maximumConcurrentFeeds: s.optional(s.int()),
    name: s.string(),
    pricingPlan: s.optional(s.lazy(() => pricingPlanQueues2017829RequestSchema)),
    reservationPlanSettings: s.optional(s.lazy(() => reservationPlanSettingsSchema)),
    status: s.optional(s.lazy(() => statusQueues2017829RequestSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      concurrentJobs: "ConcurrentJobs",
      description: "Description",
      maximumConcurrentFeeds: "MaximumConcurrentFeeds",
      name: "Name",
      pricingPlan: "PricingPlan",
      reservationPlanSettings: "ReservationPlanSettings",
      status: "Status",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
