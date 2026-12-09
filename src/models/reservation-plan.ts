import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commitmentSchema, type Commitment } from "./commitment.js";
import { renewalTypeSchema, type RenewalType } from "./renewal-type.js";
import {
  statusAwsElementalMediaConvertQueuesApiSchema,
  type StatusAwsElementalMediaConvertQueuesApi,
} from "./status-aws-elemental-media-convert-queues-api.js";

export type ReservationPlan = {
  /** The length of the term of your reserved queue pricing plan commitment. */
  commitment?: Commitment;
  /**
   * The timestamp in epoch seconds for when the current pricing plan term for this reserved queue
   * expires.
   */
  expiresAt?: Date;
  /**
   * The timestamp in epoch seconds for when you set up the current pricing plan for this reserved
   * queue.
   */
  purchasedAt?: Date;
  /**
   * Specifies whether the term of your reserved queue pricing plan is automatically extended
   * (AUTO_RENEW) or expires (EXPIRE) at the end of the term.
   */
  renewalType?: RenewalType;
  /**
   * Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS
   * determines how many jobs the queue can process in parallel; each RTS can process one job at a
   * time. When you increase this number, you extend your existing commitment with a new 12-month
   * commitment for a larger number of RTS. The new commitment begins when you purchase the
   * additional capacity. You can't decrease the number of RTS in your reserved queue.
   */
  reservedSlots?: number;
  /** Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED. */
  status?: StatusAwsElementalMediaConvertQueuesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationPlanSchema: Schema<ReservationPlan> = s.object<ReservationPlan>(
  {
    commitment: s.optional(s.lazy(() => commitmentSchema)),
    expiresAt: s.optional(s.dateTime()),
    purchasedAt: s.optional(s.dateTime()),
    renewalType: s.optional(s.lazy(() => renewalTypeSchema)),
    reservedSlots: s.optional(s.int()),
    status: s.optional(s.lazy(() => statusAwsElementalMediaConvertQueuesApiSchema)),
    _keysMap: {
      commitment: "Commitment",
      expiresAt: "ExpiresAt",
      purchasedAt: "PurchasedAt",
      renewalType: "RenewalType",
      reservedSlots: "ReservedSlots",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
