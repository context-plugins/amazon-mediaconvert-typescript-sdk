import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events.
 * Set the interval, in seconds, between status updates. MediaConvert sends an update at this
 * interval from the time the service begins processing your job to the time it completes the
 * transcode or encounters an error.
 */
export const StatusUpdateIntervalJobs2017829Request = {
  Seconds10: "SECONDS_10",
  Seconds12: "SECONDS_12",
  Seconds15: "SECONDS_15",
  Seconds20: "SECONDS_20",
  Seconds30: "SECONDS_30",
  Seconds60: "SECONDS_60",
  Seconds120: "SECONDS_120",
  Seconds180: "SECONDS_180",
  Seconds240: "SECONDS_240",
  Seconds300: "SECONDS_300",
  Seconds360: "SECONDS_360",
  Seconds420: "SECONDS_420",
  Seconds480: "SECONDS_480",
  Seconds540: "SECONDS_540",
  Seconds600: "SECONDS_600",
} as const;
export type StatusUpdateIntervalJobs2017829Request =
  | (typeof StatusUpdateIntervalJobs2017829Request)[keyof typeof StatusUpdateIntervalJobs2017829Request]
  | (string & {});

export const statusUpdateIntervalJobs2017829RequestSchema: EnumSchema<StatusUpdateIntervalJobs2017829Request> =
  s.enumOf<StatusUpdateIntervalJobs2017829Request>(StatusUpdateIntervalJobs2017829Request);
