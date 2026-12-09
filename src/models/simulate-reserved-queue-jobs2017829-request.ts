import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Enable this setting when you run a test job to estimate how many reserved transcoding
 * slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue
 * with similar performance to what you will see with one RTS in a reserved queue. This setting is
 * disabled by default.
 */
export const SimulateReservedQueueJobs2017829Request = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SimulateReservedQueueJobs2017829Request =
  | (typeof SimulateReservedQueueJobs2017829Request)[keyof typeof SimulateReservedQueueJobs2017829Request]
  | (string & {});

export const simulateReservedQueueJobs2017829RequestSchema: EnumSchema<SimulateReservedQueueJobs2017829Request> =
  s.enumOf<SimulateReservedQueueJobs2017829Request>(SimulateReservedQueueJobs2017829Request);
