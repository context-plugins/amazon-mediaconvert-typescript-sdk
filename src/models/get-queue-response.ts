import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueSchema, type Queue } from "./queue.js";

export type GetQueueResponse = {
  queue?: Queue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueueResponseSchema: Schema<GetQueueResponse> = s.object<GetQueueResponse>(
  {
    queue: s.optional(s.lazy(() => queueSchema)),
    _keysMap: {
      queue: "Queue",
    },
  },
  { additionalProperties: s.json() },
);
