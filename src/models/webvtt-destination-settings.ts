import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessibilityWebvttDestinationSettingsSchema,
  type AccessibilityWebvttDestinationSettings,
} from "./accessibility-webvtt-destination-settings.js";
import {
  stylePassthroughWebvttDestinationSettingsSchema,
  type StylePassthroughWebvttDestinationSettings,
} from "./style-passthrough-webvtt-destination-settings.js";

export type WebvttDestinationSettings = {
  /**
   * If the WebVTT captions track is intended to provide accessibility for people who are deaf or
   * hard of hearing: Set Accessibility subtitles to Enabled. When you do, MediaConvert adds
   * accessibility attributes to your output HLS or DASH manifest. For HLS manifests, MediaConvert
   * adds the following accessibility attributes under EXT-X-MEDIA for this track:
   * CHARACTERISTICS="public.accessibility.transcribes-spoken-dialog,public.accessibility.describes-music-and-sound"
   * and AUTOSELECT="YES". For DASH manifests, MediaConvert adds the following in the adaptation set
   * for this track: . If the captions track
   */
  accessibility?: AccessibilityWebvttDestinationSettings;
  /**
   * Specify how MediaConvert writes style information in your output WebVTT captions. To use the
   * available style, color, and position information from your input captions: Choose Enabled.
   * MediaConvert uses default settings when style and position information is missing from your
   * input captions. To recreate the input captions exactly: Choose Strict. MediaConvert
   * automatically applies timing adjustments, including adjustments for frame rate conversion, ad
   * avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and
   * position information from your input captions and u
   */
  stylePassthrough?: StylePassthroughWebvttDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webvttDestinationSettingsSchema: Schema<WebvttDestinationSettings> =
  s.object<WebvttDestinationSettings>(
    {
      accessibility: s.optional(s.lazy(() => accessibilityWebvttDestinationSettingsSchema)),
      stylePassthrough: s.optional(s.lazy(() => stylePassthroughWebvttDestinationSettingsSchema)),
      _keysMap: {
        accessibility: "Accessibility",
        stylePassthrough: "StylePassthrough",
      },
    },
    { additionalProperties: s.json() },
  );
