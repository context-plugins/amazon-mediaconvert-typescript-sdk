import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes whether the current job is running with accelerated transcoding. For jobs that have
 * Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For
 * jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is
 * one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service
 * determines whether the input files and job settings are compatible with accelerated transcoding.
 * If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't
 * compatible with accelerated transc
 */
export const AccelerationStatus = {
  NotApplicable: "NOT_APPLICABLE",
  InProgress: "IN_PROGRESS",
  Accelerated: "ACCELERATED",
  NotAccelerated: "NOT_ACCELERATED",
} as const;
export type AccelerationStatus = (typeof AccelerationStatus)[keyof typeof AccelerationStatus] | (string & {});

export const accelerationStatusSchema: EnumSchema<AccelerationStatus> =
  s.enumOf<AccelerationStatus>(AccelerationStatus);
