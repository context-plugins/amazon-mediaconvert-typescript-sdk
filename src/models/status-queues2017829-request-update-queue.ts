import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Pause or activate a queue by changing its status between ACTIVE and PAUSED. If you pause a queue,
 * jobs in that queue won't begin. Jobs that are running when you pause the queue continue to run
 * until they finish or result in an error.
 */
export const StatusQueues2017829RequestUpdateQueue = {
  Active: "ACTIVE",
  Paused: "PAUSED",
} as const;
export type StatusQueues2017829RequestUpdateQueue =
  | (typeof StatusQueues2017829RequestUpdateQueue)[keyof typeof StatusQueues2017829RequestUpdateQueue]
  | (string & {});

export const statusQueues2017829RequestUpdateQueueSchema: EnumSchema<StatusQueues2017829RequestUpdateQueue> =
  s.enumOf<StatusQueues2017829RequestUpdateQueue>(StatusQueues2017829RequestUpdateQueue);
