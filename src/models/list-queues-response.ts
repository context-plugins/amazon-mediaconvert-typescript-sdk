import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueSchema, type Queue } from "./queue.js";

export type ListQueuesResponse = {
  /** Use this string to request the next batch of queues. */
  nextToken?: string;
  /** List of queues. */
  queues?: Queue[];
  /**
   * The maximum number of jobs that MediaConvert can process at one time, across all of your
   * on-demand queues in the current AWS Region.
   */
  totalConcurrentJobs?: number;
  /**
   * The remaining number of concurrent jobs that are not associated with a queue and are available
   * to allocate to a queue. You can allocate these jobs when you create or update a queue.
   */
  unallocatedConcurrentJobs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueuesResponseSchema: Schema<ListQueuesResponse> = s.object<ListQueuesResponse>(
  {
    nextToken: s.optional(s.string()),
    queues: s.optional(s.array(s.lazy(() => queueSchema))),
    totalConcurrentJobs: s.optional(s.int()),
    unallocatedConcurrentJobs: s.optional(s.int()),
    _keysMap: {
      nextToken: "NextToken",
      queues: "Queues",
      totalConcurrentJobs: "TotalConcurrentJobs",
      unallocatedConcurrentJobs: "UnallocatedConcurrentJobs",
    },
  },
  { additionalProperties: s.json() },
);
