import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueueTransition = {
  /** The queue that the job was on after the transition. */
  destinationQueue?: string;
  /** The queue that the job was on before the transition. */
  sourceQueue?: string;
  /**
   * The time, in Unix epoch format, that the job moved from the source queue to the destination
   * queue.
   */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueTransitionSchema: Schema<QueueTransition> = s.object<QueueTransition>(
  {
    destinationQueue: s.optional(s.string()),
    sourceQueue: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      destinationQueue: "DestinationQueue",
      sourceQueue: "SourceQueue",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
