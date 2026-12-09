import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR. */
export const Status = {
  Submitted: "SUBMITTED",
  Progressing: "PROGRESSING",
  Complete: "COMPLETE",
  Canceled: "CANCELED",
  Error: "ERROR",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
