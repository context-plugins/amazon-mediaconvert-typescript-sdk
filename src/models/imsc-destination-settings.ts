import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessibilitySchema, type Accessibility } from "./accessibility.js";
import {
  stylePassthroughImscDestinationSettingsSchema,
  type StylePassthroughImscDestinationSettings,
} from "./style-passthrough-imsc-destination-settings.js";

export type ImscDestinationSettings = {
  /**
   * If the IMSC captions track is intended to provide accessibility for people who are deaf or hard
   * of hearing: Set Accessibility subtitles to Enabled. When you do, MediaConvert adds
   * accessibility attributes to your output HLS or DASH manifest. For HLS manifests, MediaConvert
   * adds the following accessibility attributes under EXT-X-MEDIA for this track:
   * CHARACTERISTICS="public.accessibility.transcribes-spoken-dialog,public.accessibility.describes-music-and-sound"
   * and AUTOSELECT="YES". For DASH manifests, MediaConvert adds the following in the adaptation set
   * for this track: . If the captions track i
   */
  accessibility?: Accessibility;
  /**
   * Keep this setting enabled to have MediaConvert use the font style and position information from
   * the captions source in the output. This option is available only when your input captions are
   * IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.
   */
  stylePassthrough?: StylePassthroughImscDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imscDestinationSettingsSchema: Schema<ImscDestinationSettings> =
  s.object<ImscDestinationSettings>(
    {
      accessibility: s.optional(s.lazy(() => accessibilitySchema)),
      stylePassthrough: s.optional(s.lazy(() => stylePassthroughImscDestinationSettingsSchema)),
      _keysMap: {
        accessibility: "Accessibility",
        stylePassthrough: "StylePassthrough",
      },
    },
    { additionalProperties: s.json() },
  );
