import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the IMSC captions track is intended to provide accessibility for people who are deaf or hard
 * of hearing: Set Accessibility subtitles to Enabled. When you do, MediaConvert adds accessibility
 * attributes to your output HLS or DASH manifest. For HLS manifests, MediaConvert adds the
 * following accessibility attributes under EXT-X-MEDIA for this track:
 * CHARACTERISTICS="public.accessibility.transcribes-spoken-dialog,public.accessibility.describes-music-and-sound"
 * and AUTOSELECT="YES". For DASH manifests, MediaConvert adds the following in the adaptation set
 * for this track: . If the captions track i
 */
export const Accessibility = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type Accessibility = (typeof Accessibility)[keyof typeof Accessibility] | (string & {});

export const accessibilitySchema: EnumSchema<Accessibility> = s.enumOf<Accessibility>(Accessibility);
