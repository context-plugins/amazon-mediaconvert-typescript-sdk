import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  renewalTypeReservationPlanSettingsSchema,
  type RenewalTypeReservationPlanSettings,
} from "./renewal-type-reservation-plan-settings.js";

export type ReservationPlanSettings = {
  /** The length of the term of your reserved queue pricing plan commitment. @default "ONE_YEAR" */
  commitment?: "ONE_YEAR";
  /**
   * Specifies whether the term of your reserved queue pricing plan is automatically extended
   * (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you
   * extend your commitment by 12 months from the auto renew date. You can cancel this commitment.
   */
  renewalType: RenewalTypeReservationPlanSettings;
  /**
   * Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS
   * determines how many jobs the queue can process in parallel; each RTS can process one job at a
   * time. You can't decrease the number of RTS in your reserved queue. You can increase the number
   * of RTS by extending your existing commitment with a new 12-month commitment for the larger
   * number. The new commitment begins when you purchase the additional capacity. You can't cancel
   * your commitment or revert to your original commitment after you increase the capacity.
   */
  reservedSlots: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationPlanSettingsSchema: Schema<ReservationPlanSettings> =
  s.object<ReservationPlanSettings>(
    {
      commitment: s.defaulted(s.literal("ONE_YEAR"), "ONE_YEAR"),
      renewalType: renewalTypeReservationPlanSettingsSchema,
      reservedSlots: s.int(),
      _keysMap: {
        commitment: "Commitment",
        renewalType: "RenewalType",
        reservedSlots: "ReservedSlots",
      },
    },
    { additionalProperties: s.json() },
  );
