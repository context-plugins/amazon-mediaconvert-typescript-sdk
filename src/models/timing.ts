import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Timing = {
  /** The time, in Unix epoch format, that the transcoding job finished */
  finishTime?: Date;
  /** The time, in Unix epoch format, that transcoding for the job began. */
  startTime?: Date;
  /** The time, in Unix epoch format, that you submitted the job. */
  submitTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timingSchema: Schema<Timing> = s.object<Timing>(
  {
    finishTime: s.optional(s.dateTime()),
    startTime: s.optional(s.dateTime()),
    submitTime: s.optional(s.dateTime()),
    _keysMap: {
      finishTime: "FinishTime",
      startTime: "StartTime",
      submitTime: "SubmitTime",
    },
  },
  { additionalProperties: s.json() },
);
