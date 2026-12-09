import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alignmentSchema, type Alignment } from "./alignment.js";
import { applyFontColorSchema, type ApplyFontColor } from "./apply-font-color.js";
import { backgroundColorSchema, type BackgroundColor } from "./background-color.js";
import { fallbackFontSchema, type FallbackFont } from "./fallback-font.js";
import { fontColorSchema, type FontColor } from "./font-color.js";
import { fontScriptSchema, type FontScript } from "./font-script.js";
import { outlineColorSchema, type OutlineColor } from "./outline-color.js";
import {
  removeRubyReserveAttributesSchema,
  type RemoveRubyReserveAttributes,
} from "./remove-ruby-reserve-attributes.js";
import { shadowColorSchema, type ShadowColor } from "./shadow-color.js";
import { stylePassthroughSchema, type StylePassthrough } from "./style-passthrough.js";
import { teletextSpacingSchema, type TeletextSpacing } from "./teletext-spacing.js";

export type BurninDestinationSettings = {
  /**
   * Specify the alignment of your captions. If no explicit x_position is provided, setting
   * alignment to centered will placethe captions at the bottom center of the output. Similarly,
   * setting a left alignment willalign captions to the bottom left of the output. If x and y
   * positions are given in conjunction with the alignment parameter, the font will be justified
   * (either left or centered) relative to those coordinates.
   */
  alignment?: Alignment;
  /**
   * Ignore this setting unless Style passthrough is set to Enabled and Font color set to Black,
   * Yellow, Red, Green, Blue, or Hex. Use Apply font color for additional font color controls. When
   * you choose White text only, or leave blank, your font color setting only applies to white text
   * in your input captions. For example, if your font color setting is Yellow, and your input
   * captions have red and white text, your output captions will have red and yellow text. When you
   * choose ALL_TEXT, your font color setting applies to all of your output captions text.
   */
  applyFontColor?: ApplyFontColor;
  /**
   * Specify the color of the rectangle behind the captions. Leave background color blank and set
   * Style passthrough to enabled to use the background color data from your input captions, if
   * present.
   */
  backgroundColor?: BackgroundColor;
  /**
   * Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is
   * transparent and 255 is opaque. If Style passthrough is set to enabled, leave blank to pass
   * through the background style information in your input captions to your output captions. If
   * Style passthrough is set to disabled, leave blank to use a value of 0 and remove all
   * backgrounds from your output captions.
   */
  backgroundOpacity?: number;
  /**
   * Specify the font that you want the service to use for your burn in captions when your input
   * captions specify a font that MediaConvert doesn't support. When you set Fallback font to best
   * match, or leave blank, MediaConvert uses a supported font that most closely matches the font
   * that your input captions specify. When there are multiple unsupported fonts in your input
   * captions, MediaConvert matches each font with the supported font that matches best. When you
   * explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported
   * fonts from your input.
   */
  fallbackFont?: FallbackFont;
  /**
   * Specify the color of the burned-in captions text. Leave Font color blank and set Style
   * passthrough to enabled to use the font color data from your input captions, if present.
   */
  fontColor?: FontColor;
  /**
   * Specify a bold TrueType font file to use when rendering your output captions. Enter an S3,
   * HTTP, or HTTPS URL. When you do, you must also separately specify a regular, an italic, and a
   * bold italic font file.
   */
  fontFileBold?: string;
  /**
   * Specify a bold italic TrueType font file to use when rendering your output captions. Enter an
   * S3, HTTP, or HTTPS URL. When you do, you must also separately specify a regular, a bold, and an
   * italic font file.
   */
  fontFileBoldItalic?: string;
  /**
   * Specify an italic TrueType font file to use when rendering your output captions. Enter an S3,
   * HTTP, or HTTPS URL. When you do, you must also separately specify a regular, a bold, and a bold
   * italic font file.
   */
  fontFileItalic?: string;
  /**
   * Specify a regular TrueType font file to use when rendering your output captions. Enter an S3,
   * HTTP, or HTTPS URL. When you do, you must also separately specify a bold, an italic, and a bold
   * italic font file.
   */
  fontFileRegular?: string;
  /** Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent. */
  fontOpacity?: number;
  /** Specify the Font resolution in DPI (dots per inch). */
  fontResolution?: number;
  /**
   * Set Font script to Automatically determined, or leave blank, to automatically determine the
   * font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional
   * Chinese (HANT) if your input font script uses Simplified or Traditional Chinese.
   */
  fontScript?: FontScript;
  /**
   * Specify the Font size in pixels. Must be a positive integer. Set to 0, or leave blank, for
   * automatic font size.
   */
  fontSize?: number;
  /**
   * Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal
   * digits, representing red, green, and blue, with two optional extra digits for alpha. For
   * example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of
   * 0xAA, and an alpha value of 0xBB.
   */
  hexFontColor?: string;
  /**
   * Specify font outline color. Leave Outline color blank and set Style passthrough to enabled to
   * use the font outline color data from your input captions, if present.
   */
  outlineColor?: OutlineColor;
  /**
   * Specify the Outline size of the caption text, in pixels. Leave Outline size blank and set Style
   * passthrough to enabled to use the outline size data from your input captions, if present.
   */
  outlineSize?: number;
  /**
   * Optionally remove any tts:rubyReserve attributes present in your input, that do not have a
   * tts:ruby attribute in the same element, from your output. Use if your vertical Japanese output
   * captions have alignment issues. To remove ruby reserve attributes when present: Choose Enabled.
   * To not remove any ruby reserve attributes: Keep the default value, Disabled.
   */
  removeRubyReserveAttributes?: RemoveRubyReserveAttributes;
  /**
   * Specify the color of the shadow cast by the captions. Leave Shadow color blank and set Style
   * passthrough to enabled to use the shadow color data from your input captions, if present.
   */
  shadowColor?: ShadowColor;
  /**
   * Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255
   * is opaque. If Style passthrough is set to Enabled, leave Shadow opacity blank to pass through
   * the shadow style information in your input captions to your output captions. If Style
   * passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from
   * your output captions.
   */
  shadowOpacity?: number;
  /**
   * Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2
   * would result in a shadow offset 2 pixels to the left.
   */
  shadowXOffset?: number;
  /**
   * Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2
   * would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset blank and set
   * Style passthrough to enabled to use the shadow y-offset data from your input captions, if
   * present.
   */
  shadowYOffset?: number;
  /**
   * To use the available style, color, and position information from your input captions: Set Style
   * passthrough to Enabled. Note that MediaConvert uses default settings for any missing style or
   * position information in your input captions To ignore the style and position information from
   * your input captions and use default settings: Leave blank or keep the default value, Disabled.
   * Default settings include white text with black outlining, bottom-center positioning, and
   * automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to
   * manually override any of the individua
   */
  stylePassthrough?: StylePassthrough;
  /**
   * Specify whether the text spacing in your captions is set by the captions grid, or varies
   * depending on letter width. Choose fixed grid to conform to the spacing specified in the
   * captions file more accurately. Choose proportional to make the text easier to read for closed
   * captions.
   */
  teletextSpacing?: TeletextSpacing;
  /**
   * Specify the horizontal position of the captions, relative to the left side of the output in
   * pixels. A value of 10 would result in the captions starting 10 pixels from the left of the
   * output. If no explicit x_position is provided, the horizontal caption position will be
   * determined by the alignment parameter.
   */
  xPosition?: number;
  /**
   * Specify the vertical position of the captions, relative to the top of the output in pixels. A
   * value of 10 would result in the captions starting 10 pixels from the top of the output. If no
   * explicit y_position is provided, the caption will be positioned towards the bottom of the
   * output.
   */
  yPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const burninDestinationSettingsSchema: Schema<BurninDestinationSettings> =
  s.object<BurninDestinationSettings>(
    {
      alignment: s.optional(s.lazy(() => alignmentSchema)),
      applyFontColor: s.optional(s.lazy(() => applyFontColorSchema)),
      backgroundColor: s.optional(s.lazy(() => backgroundColorSchema)),
      backgroundOpacity: s.optional(s.int()),
      fallbackFont: s.optional(s.lazy(() => fallbackFontSchema)),
      fontColor: s.optional(s.lazy(() => fontColorSchema)),
      fontFileBold: s.optional(s.string()),
      fontFileBoldItalic: s.optional(s.string()),
      fontFileItalic: s.optional(s.string()),
      fontFileRegular: s.optional(s.string()),
      fontOpacity: s.optional(s.int()),
      fontResolution: s.optional(s.int()),
      fontScript: s.optional(s.lazy(() => fontScriptSchema)),
      fontSize: s.optional(s.int()),
      hexFontColor: s.optional(s.string()),
      outlineColor: s.optional(s.lazy(() => outlineColorSchema)),
      outlineSize: s.optional(s.int()),
      removeRubyReserveAttributes: s.optional(s.lazy(() => removeRubyReserveAttributesSchema)),
      shadowColor: s.optional(s.lazy(() => shadowColorSchema)),
      shadowOpacity: s.optional(s.int()),
      shadowXOffset: s.optional(s.int()),
      shadowYOffset: s.optional(s.int()),
      stylePassthrough: s.optional(s.lazy(() => stylePassthroughSchema)),
      teletextSpacing: s.optional(s.lazy(() => teletextSpacingSchema)),
      xPosition: s.optional(s.int()),
      yPosition: s.optional(s.int()),
      _keysMap: {
        alignment: "Alignment",
        applyFontColor: "ApplyFontColor",
        backgroundColor: "BackgroundColor",
        backgroundOpacity: "BackgroundOpacity",
        fallbackFont: "FallbackFont",
        fontColor: "FontColor",
        fontFileBold: "FontFileBold",
        fontFileBoldItalic: "FontFileBoldItalic",
        fontFileItalic: "FontFileItalic",
        fontFileRegular: "FontFileRegular",
        fontOpacity: "FontOpacity",
        fontResolution: "FontResolution",
        fontScript: "FontScript",
        fontSize: "FontSize",
        hexFontColor: "HexFontColor",
        outlineColor: "OutlineColor",
        outlineSize: "OutlineSize",
        removeRubyReserveAttributes: "RemoveRubyReserveAttributes",
        shadowColor: "ShadowColor",
        shadowOpacity: "ShadowOpacity",
        shadowXOffset: "ShadowXOffset",
        shadowYOffset: "ShadowYOffset",
        stylePassthrough: "StylePassthrough",
        teletextSpacing: "TeletextSpacing",
        xPosition: "XPosition",
        yPosition: "YPosition",
      },
    },
    { additionalProperties: s.json() },
  );
