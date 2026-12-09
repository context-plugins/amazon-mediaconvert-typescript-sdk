import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This setting can improve the compatibility of your output with video players on obsolete devices.
 * It applies only to DASH outputs with DRM encryption. Choose Unencrypted SEI only to correct
 * problems with playback on older H.264 devices. Choose CENC v1 unencrypted headers to leave NAL
 * unit headers and slice headers unencrypted for H.265 outputs, improving compatibility with strict
 * HEVC decoders. Otherwise, keep the default setting CENC v1.
 */
export const PlaybackDeviceCompatibility = {
  CencV1: "CENC_V1",
  UnencryptedSei: "UNENCRYPTED_SEI",
  CencV1UnencryptedHeaders: "CENC_V1_UNENCRYPTED_HEADERS",
} as const;
export type PlaybackDeviceCompatibility =
  | (typeof PlaybackDeviceCompatibility)[keyof typeof PlaybackDeviceCompatibility]
  | (string & {});

export const playbackDeviceCompatibilitySchema: EnumSchema<PlaybackDeviceCompatibility> =
  s.enumOf<PlaybackDeviceCompatibility>(PlaybackDeviceCompatibility);
