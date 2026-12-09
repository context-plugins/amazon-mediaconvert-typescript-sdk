import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Initial state of the queue. If you create a paused queue, then jobs in that queue won't begin.
 */
export const StatusQueues2017829Request = {
  Active: "ACTIVE",
  Paused: "PAUSED",
} as const;
export type StatusQueues2017829Request =
  | (typeof StatusQueues2017829Request)[keyof typeof StatusQueues2017829Request]
  | (string & {});

export const statusQueues2017829RequestSchema: EnumSchema<StatusQueues2017829Request> =
  s.enumOf<StatusQueues2017829Request>(StatusQueues2017829Request);
