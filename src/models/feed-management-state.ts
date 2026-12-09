import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Elemental Inference Feed management state. */
export const FeedManagementState = {
  Created: "CREATED",
  Associated: "ASSOCIATED",
  PendingDeletion: "PENDING_DELETION",
  Deleted: "DELETED",
} as const;
export type FeedManagementState =
  | (typeof FeedManagementState)[keyof typeof FeedManagementState]
  | (string & {});

export const feedManagementStateSchema: EnumSchema<FeedManagementState> =
  s.enumOf<FeedManagementState>(FeedManagementState);
