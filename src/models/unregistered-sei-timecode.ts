import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Inserts timecode for each frame as 4 bytes of an unregistered SEI message. */
export const UnregisteredSeiTimecode = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type UnregisteredSeiTimecode =
  | (typeof UnregisteredSeiTimecode)[keyof typeof UnregisteredSeiTimecode]
  | (string & {});

export const unregisteredSeiTimecodeSchema: EnumSchema<UnregisteredSeiTimecode> =
  s.enumOf<UnregisteredSeiTimecode>(UnregisteredSeiTimecode);
