import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED. */
export const StatusAwsElementalMediaConvertQueuesApi = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type StatusAwsElementalMediaConvertQueuesApi =
  | (typeof StatusAwsElementalMediaConvertQueuesApi)[keyof typeof StatusAwsElementalMediaConvertQueuesApi]
  | (string & {});

export const statusAwsElementalMediaConvertQueuesApiSchema: EnumSchema<StatusAwsElementalMediaConvertQueuesApi> =
  s.enumOf<StatusAwsElementalMediaConvertQueuesApi>(StatusAwsElementalMediaConvertQueuesApi);
