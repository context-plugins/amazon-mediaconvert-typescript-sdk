import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingPlanSchema, type PricingPlan } from "./pricing-plan.js";
import { reservationPlanSchema, type ReservationPlan } from "./reservation-plan.js";
import { serviceOverrideSchema, type ServiceOverride } from "./service-override.js";
import { statusQueueSchema, type StatusQueue } from "./status-queue.js";
import {
  typeAwsElementalMediaConvertQueuesApiSchema,
  type TypeAwsElementalMediaConvertQueuesApi,
} from "./type-aws-elemental-media-convert-queues-api.js";

export type Queue = {
  /** An identifier for this resource that is unique within all of AWS. */
  arn?: string;
  /** The maximum number of jobs your queue can process concurrently. */
  concurrentJobs?: number;
  /** The timestamp in epoch seconds for when you created the queue. */
  createdAt?: Date;
  /** An optional description that you create for each queue. */
  description?: string;
  /** The timestamp in epoch seconds for when you most recently updated the queue. */
  lastUpdated?: Date;
  /**
   * Specify the maximum number of Elemental Inference feeds MediaConvert can process concurrently.
   */
  maximumConcurrentFeeds?: number;
  /** A name that you create for each queue. Each name must be unique within your account. */
  name: string;
  /**
   * Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you
   * pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding
   * capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing
   * requires a 12-month commitment.
   */
  pricingPlan?: PricingPlan;
  /** The estimated number of jobs with a PROGRESSING status. */
  progressingJobsCount?: number;
  reservationPlan?: ReservationPlan;
  /**
   * A list of any service overrides applied by MediaConvert to the settings that you have
   * configured. If you see any overrides, we recommend that you contact AWS Support.
   */
  serviceOverrides?: ServiceOverride[];
  /**
   * Queues can be ACTIVE or PAUSED. If you pause a queue, the service won't begin processing jobs
   * in that queue. Jobs that are running when you pause the queue continue to run until they finish
   * or result in an error.
   */
  status?: StatusQueue;
  /** The estimated number of jobs with a SUBMITTED status. */
  submittedJobsCount?: number;
  /**
   * Specifies whether this on-demand queue is system or custom. System queues are built in. You
   * can't modify or delete system queues. You can create and modify custom queues.
   */
  type?: TypeAwsElementalMediaConvertQueuesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueSchema: Schema<Queue> = s.object<Queue>(
  {
    arn: s.optional(s.string()),
    concurrentJobs: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    lastUpdated: s.optional(s.dateTime()),
    maximumConcurrentFeeds: s.optional(s.int()),
    name: s.string(),
    pricingPlan: s.optional(s.lazy(() => pricingPlanSchema)),
    progressingJobsCount: s.optional(s.int()),
    reservationPlan: s.optional(s.lazy(() => reservationPlanSchema)),
    serviceOverrides: s.optional(s.array(s.lazy(() => serviceOverrideSchema))),
    status: s.optional(s.lazy(() => statusQueueSchema)),
    submittedJobsCount: s.optional(s.int()),
    type: s.optional(s.lazy(() => typeAwsElementalMediaConvertQueuesApiSchema)),
    _keysMap: {
      arn: "Arn",
      concurrentJobs: "ConcurrentJobs",
      createdAt: "CreatedAt",
      description: "Description",
      lastUpdated: "LastUpdated",
      maximumConcurrentFeeds: "MaximumConcurrentFeeds",
      name: "Name",
      pricingPlan: "PricingPlan",
      progressingJobsCount: "ProgressingJobsCount",
      reservationPlan: "ReservationPlan",
      serviceOverrides: "ServiceOverrides",
      status: "Status",
      submittedJobsCount: "SubmittedJobsCount",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
