import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HopDestination = {
  /**
   * Optional. When you set up a job to use queue hopping, you can specify a different relative
   * priority for the job in the destination queue. If you don't specify, the relative priority will
   * remain the same as in the previous queue.
   */
  priority?: number;
  /**
   * Optional unless the job is submitted on the default queue. When you set up a job to use queue
   * hopping, you can specify a destination queue. This queue cannot be the original queue to which
   * the job is submitted. If the original queue isn't the default queue and you don't specify the
   * destination queue, the job will move to the default queue.
   */
  queue?: string;
  /**
   * Required for setting up a job to use queue hopping. Minimum wait time in minutes until the job
   * can hop to the destination queue. Valid range is 1 to 4320 minutes, inclusive.
   */
  waitMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hopDestinationSchema: Schema<HopDestination> = s.object<HopDestination>(
  {
    priority: s.optional(s.int()),
    queue: s.optional(s.string()),
    waitMinutes: s.optional(s.int()),
    _keysMap: {
      priority: "Priority",
      queue: "Queue",
      waitMinutes: "WaitMinutes",
    },
  },
  { additionalProperties: s.json() },
);
