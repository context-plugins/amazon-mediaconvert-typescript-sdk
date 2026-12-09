import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Keep this setting enabled to have MediaConvert use the font style and position information from
 * the captions source in the output. This option is available only when your input captions are
 * IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.
 */
export const StylePassthroughImscDestinationSettings = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StylePassthroughImscDestinationSettings =
  | (typeof StylePassthroughImscDestinationSettings)[keyof typeof StylePassthroughImscDestinationSettings]
  | (string & {});

export const stylePassthroughImscDestinationSettingsSchema: EnumSchema<StylePassthroughImscDestinationSettings> =
  s.enumOf<StylePassthroughImscDestinationSettings>(StylePassthroughImscDestinationSettings);
