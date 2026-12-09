import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS)
 * you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar
 * performance to what you will see with one RTS in a reserved queue. This setting is disabled by
 * default.
 */
export const SimulateReservedQueue = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SimulateReservedQueue =
  | (typeof SimulateReservedQueue)[keyof typeof SimulateReservedQueue]
  | (string & {});

export const simulateReservedQueueSchema: EnumSchema<SimulateReservedQueue> =
  s.enumOf<SimulateReservedQueue>(SimulateReservedQueue);
