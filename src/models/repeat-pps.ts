import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Places a PPS header on each encoded picture, even if repeated. */
export const RepeatPps = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type RepeatPps = (typeof RepeatPps)[keyof typeof RepeatPps] | (string & {});

export const repeatPpsSchema: EnumSchema<RepeatPps> = s.enumOf<RepeatPps>(RepeatPps);
