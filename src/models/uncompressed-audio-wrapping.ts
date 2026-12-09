import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the audio frame wrapping mode for PCM tracks in MXF outputs. AUTO (default): Uses
 * codec-appropriate defaults - BWF for H.264/AVC, AES3 for MPEG2/XDCAM. AES3: Use AES3 frame
 * wrapping with SMPTE-compliant descriptors. This setting only takes effect when the MXF profile is
 * OP1a.
 */
export const UncompressedAudioWrapping = {
  Auto: "AUTO",
  Aes3: "AES3",
} as const;
export type UncompressedAudioWrapping =
  | (typeof UncompressedAudioWrapping)[keyof typeof UncompressedAudioWrapping]
  | (string & {});

export const uncompressedAudioWrappingSchema: EnumSchema<UncompressedAudioWrapping> =
  s.enumOf<UncompressedAudioWrapping>(UncompressedAudioWrapping);
