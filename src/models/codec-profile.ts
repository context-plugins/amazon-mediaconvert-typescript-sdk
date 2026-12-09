import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the AAC profile. For the widest player compatibility and where higher bitrates are
 * acceptable: Keep the default profile, LC (AAC-LC) For improved audio performance at lower
 * bitrates: Choose HEV1 or HEV2. HEV1 (AAC-HE v1) adds spectral band replication to improve speech
 * audio at low bitrates. HEV2 (AAC-HE v2) adds parametric stereo, which optimizes for encoding
 * stereo audio at very low bitrates. For improved audio quality at lower bitrates, adaptive audio
 * bitrate switching, and loudness control: Choose XHE.
 */
export const CodecProfile = {
  Lc: "LC",
  Hev1: "HEV1",
  Hev2: "HEV2",
  Xhe: "XHE",
} as const;
export type CodecProfile = (typeof CodecProfile)[keyof typeof CodecProfile] | (string & {});

export const codecProfileSchema: EnumSchema<CodecProfile> = s.enumOf<CodecProfile>(CodecProfile);
