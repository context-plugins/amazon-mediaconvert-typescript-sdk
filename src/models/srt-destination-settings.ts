import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stylePassthroughSrtDestinationSettingsSchema,
  type StylePassthroughSrtDestinationSettings,
} from "./style-passthrough-srt-destination-settings.js";

export type SrtDestinationSettings = {
  /**
   * Set Style passthrough to ENABLED to use the available style, color, and position information
   * from your input captions. MediaConvert uses default settings for any missing style and position
   * information in your input captions. Set Style passthrough to DISABLED, or leave blank, to
   * ignore the style and position information from your input captions and use simplified output
   * captions.
   */
  stylePassthrough?: StylePassthroughSrtDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtDestinationSettingsSchema: Schema<SrtDestinationSettings> = s.object<SrtDestinationSettings>(
  {
    stylePassthrough: s.optional(s.lazy(() => stylePassthroughSrtDestinationSettingsSchema)),
    _keysMap: {
      stylePassthrough: "StylePassthrough",
    },
  },
  { additionalProperties: s.json() },
);
