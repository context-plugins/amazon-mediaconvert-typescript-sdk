import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ignore this setting unless Style Passthrough is set to Enabled and Font color set to Black,
 * Yellow, Red, Green, Blue, or Hex. Use Apply font color for additional font color controls. When
 * you choose White text only, or leave blank, your font color setting only applies to white text in
 * your input captions. For example, if your font color setting is Yellow, and your input captions
 * have red and white text, your output captions will have red and yellow text. When you choose
 * ALL_TEXT, your font color setting applies to all of your output captions text.
 */
export const ApplyFontColorDvbSubDestinationSettings = {
  WhiteTextOnly: "WHITE_TEXT_ONLY",
  AllText: "ALL_TEXT",
} as const;
export type ApplyFontColorDvbSubDestinationSettings =
  | (typeof ApplyFontColorDvbSubDestinationSettings)[keyof typeof ApplyFontColorDvbSubDestinationSettings]
  | (string & {});

export const applyFontColorDvbSubDestinationSettingsSchema: EnumSchema<ApplyFontColorDvbSubDestinationSettings> =
  s.enumOf<ApplyFontColorDvbSubDestinationSettings>(ApplyFontColorDvbSubDestinationSettings);
