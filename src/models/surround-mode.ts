import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels. */
export const SurroundMode = {
  NotIndicated: "NOT_INDICATED",
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type SurroundMode = (typeof SurroundMode)[keyof typeof SurroundMode] | (string & {});

export const surroundModeSchema: EnumSchema<SurroundMode> = s.enumOf<SurroundMode>(SurroundMode);
