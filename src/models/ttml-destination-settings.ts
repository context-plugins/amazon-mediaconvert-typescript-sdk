import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  backgroundColorTtmlDestinationSettingsSchema,
  type BackgroundColorTtmlDestinationSettings,
} from "./background-color-ttml-destination-settings.js";
import {
  fontColorTtmlDestinationSettingsSchema,
  type FontColorTtmlDestinationSettings,
} from "./font-color-ttml-destination-settings.js";
import { fontStyleSchema, type FontStyle } from "./font-style.js";
import { fontWeightSchema, type FontWeight } from "./font-weight.js";
import {
  stylePassthroughTtmlDestinationSettingsSchema,
  type StylePassthroughTtmlDestinationSettings,
} from "./style-passthrough-ttml-destination-settings.js";
import { textDecorationSchema, type TextDecoration } from "./text-decoration.js";

export type TtmlDestinationSettings = {
  /**
   * Specify the color of the rectangle behind the captions. If Style passthrough is set to enabled,
   * leave blank or set to Auto to pass through the background color from your input captions. If
   * Style passthrough is set to disabled, leave blank or set to Auto to use the default black.
   */
  backgroundColor?: BackgroundColorTtmlDestinationSettings;
  /**
   * Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is
   * transparent and 255 is opaque. If Style passthrough is set to enabled, leave blank to pass
   * through the background style information in your input captions to your output captions. If
   * Style passthrough is set to disabled and backgroundColor is set, leave blank to use a value of
   * 255 (opaque).
   */
  backgroundOpacity?: number;
  /**
   * Specify the color of the captions text. If Style passthrough is set to enabled, leave blank or
   * set to Auto to pass through the font color from your input captions. If Style passthrough is
   * set to disabled, leave blank or set to Auto to use the default white.
   */
  fontColor?: FontColorTtmlDestinationSettings;
  /**
   * Specify the opacity of the captions. Enter a value from 0 to 255, where 0 is transparent and
   * 255 is opaque. If Style passthrough is set to enabled, leave blank to pass through the font
   * opacity information in your input captions to your output captions. If Style passthrough is set
   * to disabled and fontColor is set, leave blank to use a value of 255 (opaque).
   */
  fontOpacity?: number;
  /**
   * Specify the Font size in pixels. Must be a positive integer. Set to 0, or leave blank, for
   * automatic font size.
   */
  fontSize?: number;
  /**
   * Specify the font style of the caption text. If Style passthrough is set to enabled, leave blank
   * to pass through the font style from your input captions. If Style passthrough is set to
   * disabled, leave blank to use the default normal style.
   */
  fontStyle?: FontStyle;
  /**
   * Specify the font weight of the caption text. If Style passthrough is set to enabled, leave
   * blank to pass through the font weight from your input captions. If Style passthrough is set to
   * disabled, leave blank to use the default normal weight.
   */
  fontWeight?: FontWeight;
  /**
   * Pass through style and position information from a TTML-like input source (TTML, IMSC,
   * SMPTE-TT) to the TTML output.
   */
  stylePassthrough?: StylePassthroughTtmlDestinationSettings;
  /**
   * Specify the text decoration of the caption text. If Style passthrough is set to enabled, leave
   * blank to pass through the text decoration from your input captions. If Style passthrough is set
   * to disabled, leave blank to use the default of none.
   */
  textDecoration?: TextDecoration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ttmlDestinationSettingsSchema: Schema<TtmlDestinationSettings> =
  s.object<TtmlDestinationSettings>(
    {
      backgroundColor: s.optional(s.lazy(() => backgroundColorTtmlDestinationSettingsSchema)),
      backgroundOpacity: s.optional(s.int()),
      fontColor: s.optional(s.lazy(() => fontColorTtmlDestinationSettingsSchema)),
      fontOpacity: s.optional(s.int()),
      fontSize: s.optional(s.int()),
      fontStyle: s.optional(s.lazy(() => fontStyleSchema)),
      fontWeight: s.optional(s.lazy(() => fontWeightSchema)),
      stylePassthrough: s.optional(s.lazy(() => stylePassthroughTtmlDestinationSettingsSchema)),
      textDecoration: s.optional(s.lazy(() => textDecorationSchema)),
      _keysMap: {
        backgroundColor: "BackgroundColor",
        backgroundOpacity: "BackgroundOpacity",
        fontColor: "FontColor",
        fontOpacity: "FontOpacity",
        fontSize: "FontSize",
        fontStyle: "FontStyle",
        fontWeight: "FontWeight",
        stylePassthrough: "StylePassthrough",
        textDecoration: "TextDecoration",
      },
    },
    { additionalProperties: s.json() },
  );
