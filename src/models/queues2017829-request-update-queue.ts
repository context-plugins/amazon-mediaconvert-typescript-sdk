import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationPlanSettingsSchema, type ReservationPlanSettings } from "./reservation-plan-settings.js";
import {
  statusQueues2017829RequestUpdateQueueSchema,
  type StatusQueues2017829RequestUpdateQueue,
} from "./status-queues2017829-request-update-queue.js";

export type Queues2017829RequestUpdateQueue = {
  /**
   * Specify the maximum number of jobs your queue can process concurrently. For on-demand queues,
   * the value you enter is constrained by your service quotas for Maximum concurrent jobs, per
   * on-demand queue and Maximum concurrent jobs, per account. For reserved queues, update your
   * reservation plan instead in order to increase your yearly commitment.
   */
  concurrentJobs?: number;
  /** The new description for the queue, if you are changing it. */
  description?: string;
  /**
   * Specify the maximum number of Elemental Inference feeds MediaConvert can process concurrently.
   */
  maximumConcurrentFeeds?: number;
  reservationPlanSettings?: ReservationPlanSettings;
  /**
   * Pause or activate a queue by changing its status between ACTIVE and PAUSED. If you pause a
   * queue, jobs in that queue won't begin. Jobs that are running when you pause the queue continue
   * to run until they finish or result in an error.
   */
  status?: StatusQueues2017829RequestUpdateQueue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queues2017829RequestUpdateQueueSchema: Schema<Queues2017829RequestUpdateQueue> =
  s.object<Queues2017829RequestUpdateQueue>(
    {
      concurrentJobs: s.optional(s.int()),
      description: s.optional(s.string()),
      maximumConcurrentFeeds: s.optional(s.int()),
      reservationPlanSettings: s.optional(s.lazy(() => reservationPlanSettingsSchema)),
      status: s.optional(s.lazy(() => statusQueues2017829RequestUpdateQueueSchema)),
      _keysMap: {
        concurrentJobs: "ConcurrentJobs",
        description: "Description",
        maximumConcurrentFeeds: "MaximumConcurrentFeeds",
        reservationPlanSettings: "ReservationPlanSettings",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
