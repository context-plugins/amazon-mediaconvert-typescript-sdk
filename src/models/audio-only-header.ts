import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback
 * issues. Keep the default value, Include, to output audio-only headers. Choose Exclude to remove
 * the audio-only headers from your audio segments.
 */
export const AudioOnlyHeader = {
  Include: "INCLUDE",
  Exclude: "EXCLUDE",
} as const;
export type AudioOnlyHeader = (typeof AudioOnlyHeader)[keyof typeof AudioOnlyHeader] | (string & {});

export const audioOnlyHeaderSchema: EnumSchema<AudioOnlyHeader> = s.enumOf<AudioOnlyHeader>(AudioOnlyHeader);
