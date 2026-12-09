import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates that HDR10+ (SMPTE ST 2094-40) dynamic metadata was detected in the HEVC bitstream.
 * Present only when detected.
 */
export const Hdr10PlusPresence = {
  Present: "PRESENT",
} as const;
export type Hdr10PlusPresence = (typeof Hdr10PlusPresence)[keyof typeof Hdr10PlusPresence] | (string & {});

export const hdr10PlusPresenceSchema: EnumSchema<Hdr10PlusPresence> =
  s.enumOf<Hdr10PlusPresence>(Hdr10PlusPresence);
