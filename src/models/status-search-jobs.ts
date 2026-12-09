import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSearchJobs = {
  Submitted: "SUBMITTED",
  Progressing: "PROGRESSING",
  Complete: "COMPLETE",
  Canceled: "CANCELED",
  Error: "ERROR",
} as const;
export type StatusSearchJobs = (typeof StatusSearchJobs)[keyof typeof StatusSearchJobs] | (string & {});

export const statusSearchJobsSchema: EnumSchema<StatusSearchJobs> =
  s.enumOf<StatusSearchJobs>(StatusSearchJobs);
