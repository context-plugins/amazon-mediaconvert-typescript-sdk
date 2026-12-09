import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The length of the term of your reserved queue pricing plan commitment. */
export const Commitment = {
  OneYear: "ONE_YEAR",
} as const;
export type Commitment = (typeof Commitment)[keyof typeof Commitment] | (string & {});

export const commitmentSchema: EnumSchema<Commitment> = s.enumOf<Commitment>(Commitment);
