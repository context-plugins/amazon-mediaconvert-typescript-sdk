import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the term of your reserved queue pricing plan is automatically extended
 * (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you
 * extend your commitment by 12 months from the auto renew date. You can cancel this commitment.
 */
export const RenewalTypeReservationPlanSettings = {
  AutoRenew: "AUTO_RENEW",
  Expire: "EXPIRE",
} as const;
export type RenewalTypeReservationPlanSettings =
  | (typeof RenewalTypeReservationPlanSettings)[keyof typeof RenewalTypeReservationPlanSettings]
  | (string & {});

export const renewalTypeReservationPlanSettingsSchema: EnumSchema<RenewalTypeReservationPlanSettings> =
  s.enumOf<RenewalTypeReservationPlanSettings>(RenewalTypeReservationPlanSettings);
