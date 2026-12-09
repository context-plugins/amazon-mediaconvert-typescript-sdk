import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A job's share status can be NOT_SHARED, INITIATED, or SHARED */
export const ShareStatus = {
  NotShared: "NOT_SHARED",
  Initiated: "INITIATED",
  Shared: "SHARED",
} as const;
export type ShareStatus = (typeof ShareStatus)[keyof typeof ShareStatus] | (string & {});

export const shareStatusSchema: EnumSchema<ShareStatus> = s.enumOf<ShareStatus>(ShareStatus);
