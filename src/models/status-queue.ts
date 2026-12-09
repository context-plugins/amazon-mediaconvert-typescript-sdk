import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Queues can be ACTIVE or PAUSED. If you pause a queue, the service won't begin processing jobs in
 * that queue. Jobs that are running when you pause the queue continue to run until they finish or
 * result in an error.
 */
export const StatusQueue = {
  Active: "ACTIVE",
  Paused: "PAUSED",
} as const;
export type StatusQueue = (typeof StatusQueue)[keyof typeof StatusQueue] | (string & {});

export const statusQueueSchema: EnumSchema<StatusQueue> = s.enumOf<StatusQueue>(StatusQueue);
