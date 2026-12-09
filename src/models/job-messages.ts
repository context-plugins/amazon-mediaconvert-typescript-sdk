import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobMessages = {
  /** List of messages that are informational only and don't indicate a problem with your job. */
  info?: string[];
  /**
   * List of messages that warn about conditions that might cause your job not to run or to fail.
   */
  warning?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobMessagesSchema: Schema<JobMessages> = s.object<JobMessages>(
  {
    info: s.optional(s.array(s.string())),
    warning: s.optional(s.array(s.string())),
    _keysMap: {
      info: "Info",
      warning: "Warning",
    },
  },
  { additionalProperties: s.json() },
);
