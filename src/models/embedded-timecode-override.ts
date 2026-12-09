import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set Embedded timecode override to Use MDPM when your AVCHD input contains timecode tag data in
 * the Modified Digital Video Pack Metadata. When you do, we recommend you also set Timecode source
 * to Embedded. Leave Embedded timecode override blank, or set to None, when your input does not
 * contain MDPM timecode.
 */
export const EmbeddedTimecodeOverride = {
  None: "NONE",
  UseMdpm: "USE_MDPM",
} as const;
export type EmbeddedTimecodeOverride =
  | (typeof EmbeddedTimecodeOverride)[keyof typeof EmbeddedTimecodeOverride]
  | (string & {});

export const embeddedTimecodeOverrideSchema: EnumSchema<EmbeddedTimecodeOverride> =
  s.enumOf<EmbeddedTimecodeOverride>(EmbeddedTimecodeOverride);
