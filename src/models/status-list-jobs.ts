import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListJobs = {
  Submitted: "SUBMITTED",
  Progressing: "PROGRESSING",
  Complete: "COMPLETE",
  Canceled: "CANCELED",
  Error: "ERROR",
} as const;
export type StatusListJobs = (typeof StatusListJobs)[keyof typeof StatusListJobs] | (string & {});

export const statusListJobsSchema: EnumSchema<StatusListJobs> = s.enumOf<StatusListJobs>(StatusListJobs);
