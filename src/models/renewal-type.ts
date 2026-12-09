import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the term of your reserved queue pricing plan is automatically extended
 * (AUTO_RENEW) or expires (EXPIRE) at the end of the term.
 */
export const RenewalType = {
  AutoRenew: "AUTO_RENEW",
  Expire: "EXPIRE",
} as const;
export type RenewalType = (typeof RenewalType)[keyof typeof RenewalType] | (string & {});

export const renewalTypeSchema: EnumSchema<RenewalType> = s.enumOf<RenewalType>(RenewalType);
