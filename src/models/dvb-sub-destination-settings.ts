import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  alignmentDvbSubDestinationSettingsSchema,
  type AlignmentDvbSubDestinationSettings,
} from "./alignment-dvb-sub-destination-settings.js";
import {
  applyFontColorDvbSubDestinationSettingsSchema,
  type ApplyFontColorDvbSubDestinationSettings,
} from "./apply-font-color-dvb-sub-destination-settings.js";
import { backgroundColorSchema, type BackgroundColor } from "./background-color.js";
import { ddsHandlingSchema, type DdsHandling } from "./dds-handling.js";
import { fallbackFontSchema, type FallbackFont } from "./fallback-font.js";
import {
  fontColorDvbSubDestinationSettingsSchema,
  type FontColorDvbSubDestinationSettings,
} from "./font-color-dvb-sub-destination-settings.js";
import {
  fontScriptDvbSubDestinationSettingsSchema,
  type FontScriptDvbSubDestinationSettings,
} from "./font-script-dvb-sub-destination-settings.js";
import {
  outlineColorDvbSubDestinationSettingsSchema,
  type OutlineColorDvbSubDestinationSettings,
} from "./outline-color-dvb-sub-destination-settings.js";
import {
  shadowColorDvbSubDestinationSettingsSchema,
  type ShadowColorDvbSubDestinationSettings,
} from "./shadow-color-dvb-sub-destination-settings.js";
import { stylePassthroughSchema, type StylePassthrough } from "./style-passthrough.js";
import { subtitlingTypeSchema, type SubtitlingType } from "./subtitling-type.js";
import {
  teletextSpacingDvbSubDestinationSettingsSchema,
  type TeletextSpacingDvbSubDestinationSettings,
} from "./teletext-spacing-dvb-sub-destination-settings.js";

export type DvbSubDestinationSettings = {
  /**
   * Specify the alignment of your captions. If no explicit x_position is provided, setting
   * alignment to centered will placethe captions at the bottom center of the output. Similarly,
   * setting a left alignment willalign captions to the bottom left of the output. If x and y
   * positions are given in conjunction with the alignment parameter, the font will be justified
   * (either left or centered) relative to those coordinates. Within your job settings, all of your
   * DVB-Sub settings must be identical.
   */
  alignment?: AlignmentDvbSubDestinationSettings;
  /**
   * Ignore this setting unless Style Passthrough is set to Enabled and Font color set to Black,
   * Yellow, Red, Green, Blue, or Hex. Use Apply font color for additional font color controls. When
   * you choose White text only, or leave blank, your font color setting only applies to white text
   * in your input captions. For example, if your font color setting is Yellow, and your input
   * captions have red and white text, your output captions will have red and yellow text. When you
   * choose ALL_TEXT, your font color setting applies to all of your output captions text.
   */
  applyFontColor?: ApplyFontColorDvbSubDestinationSettings;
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
   * backgrounds from your output captions. Within your job settings, all of your DVB-Sub settings
   * must be identical.
   */
  backgroundOpacity?: number;
  /**
   * Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from
   * this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you
   * do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS
   * y-coordinate. To include the DDS, but not include display window data: Choose No display
   * window. When you do, you can write position metadata to the page composition segment (PCS) with
   * DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or
   * less, MediaConvert doesn't include the DDS,
   */
  ddsHandling?: DdsHandling;
  /**
   * Use this setting, along with DDS y-coordinate, to specify the upper left corner of the display
   * definition segment (DDS) display window. With this setting, specify the distance, in pixels,
   * between the left side of the frame and the left side of the DDS display window. Keep the
   * default value, 0, to have MediaConvert automatically choose this offset. Related setting: When
   * you use this setting, you must set DDS handling to a value other than None. MediaConvert uses
   * these values to determine whether to write page position data to the DDS or to the page
   * composition segment. All burn-in and DVB-Sub f
   */
  ddsXCoordinate?: number;
  /**
   * Use this setting, along with DDS x-coordinate, to specify the upper left corner of the display
   * definition segment (DDS) display window. With this setting, specify the distance, in pixels,
   * between the top of the frame and the top of the DDS display window. Keep the default value, 0,
   * to have MediaConvert automatically choose this offset. Related setting: When you use this
   * setting, you must set DDS handling to a value other than None. MediaConvert uses these values
   * to determine whether to write page position data to the DDS or to the page composition segment
   * (PCS). All burn-in and DVB-Sub font se
   */
  ddsYCoordinate?: number;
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
   * Specify the color of the captions text. Leave Font color blank and set Style passthrough to
   * enabled to use the font color data from your input captions, if present. Within your job
   * settings, all of your DVB-Sub settings must be identical.
   */
  fontColor?: FontColorDvbSubDestinationSettings;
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
  /**
   * Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent. Within your job
   * settings, all of your DVB-Sub settings must be identical.
   */
  fontOpacity?: number;
  /**
   * Specify the Font resolution in DPI (dots per inch). Within your job settings, all of your
   * DVB-Sub settings must be identical.
   */
  fontResolution?: number;
  /**
   * Set Font script to Automatically determined, or leave blank, to automatically determine the
   * font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional
   * Chinese (HANT) if your input font script uses Simplified or Traditional Chinese. Within your
   * job settings, all of your DVB-Sub settings must be identical.
   */
  fontScript?: FontScriptDvbSubDestinationSettings;
  /**
   * Specify the Font size in pixels. Must be a positive integer. Set to 0, or leave blank, for
   * automatic font size. Within your job settings, all of your DVB-Sub settings must be identical.
   */
  fontSize?: number;
  /**
   * Specify the height, in pixels, of this set of DVB-Sub captions. The default value is 576
   * pixels. Related setting: When you use this setting, you must set DDS handling to a value other
   * than None. All burn-in and DVB-Sub font settings must match.
   */
  height?: number;
  /**
   * Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal
   * digits, representing red, green, and blue, with two optional extra digits for alpha. For
   * example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of
   * 0xAA, and an alpha value of 0xBB.
   */
  hexFontColor?: string;
  /**
   * Specify font outline color. Leave Outline color blank and set Style passthrough to enabled to
   * use the font outline color data from your input captions, if present. Within your job settings,
   * all of your DVB-Sub settings must be identical.
   */
  outlineColor?: OutlineColorDvbSubDestinationSettings;
  /**
   * Specify the Outline size of the caption text, in pixels. Leave Outline size blank and set Style
   * passthrough to enabled to use the outline size data from your input captions, if present.
   * Within your job settings, all of your DVB-Sub settings must be identical.
   */
  outlineSize?: number;
  /**
   * Specify the color of the shadow cast by the captions. Leave Shadow color blank and set Style
   * passthrough to enabled to use the shadow color data from your input captions, if present.
   * Within your job settings, all of your DVB-Sub settings must be identical.
   */
  shadowColor?: ShadowColorDvbSubDestinationSettings;
  /**
   * Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255
   * is opaque. If Style passthrough is set to Enabled, leave Shadow opacity blank to pass through
   * the shadow style information in your input captions to your output captions. If Style
   * passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from
   * your output captions. Within your job settings, all of your DVB-Sub settings must be identical.
   */
  shadowOpacity?: number;
  /**
   * Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2
   * would result in a shadow offset 2 pixels to the left. Within your job settings, all of your
   * DVB-Sub settings must be identical.
   */
  shadowXOffset?: number;
  /**
   * Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2
   * would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset blank and set
   * Style passthrough to enabled to use the shadow y-offset data from your input captions, if
   * present. Within your job settings, all of your DVB-Sub settings must be identical.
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
   * Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing
   * impaired if your subtitles include audio descriptions and dialogue. Choose standard if your
   * subtitles include only dialogue.
   */
  subtitlingType?: SubtitlingType;
  /**
   * Specify whether the Text spacing in your captions is set by the captions grid, or varies
   * depending on letter width. Choose fixed grid to conform to the spacing specified in the
   * captions file more accurately. Choose proportional to make the text easier to read for closed
   * captions. Within your job settings, all of your DVB-Sub settings must be identical.
   */
  teletextSpacing?: TeletextSpacingDvbSubDestinationSettings;
  /**
   * Specify the width, in pixels, of this set of DVB-Sub captions. The default value is 720 pixels.
   * Related setting: When you use this setting, you must set DDS handling to a value other than
   * None. All burn-in and DVB-Sub font settings must match.
   */
  width?: number;
  /**
   * Specify the horizontal position of the captions, relative to the left side of the output in
   * pixels. A value of 10 would result in the captions starting 10 pixels from the left of the
   * output. If no explicit x_position is provided, the horizontal caption position will be
   * determined by the alignment parameter. Within your job settings, all of your DVB-Sub settings
   * must be identical.
   */
  xPosition?: number;
  /**
   * Specify the vertical position of the captions, relative to the top of the output in pixels. A
   * value of 10 would result in the captions starting 10 pixels from the top of the output. If no
   * explicit y_position is provided, the caption will be positioned towards the bottom of the
   * output. Within your job settings, all of your DVB-Sub settings must be identical.
   */
  yPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbSubDestinationSettingsSchema: Schema<DvbSubDestinationSettings> =
  s.object<DvbSubDestinationSettings>(
    {
      alignment: s.optional(s.lazy(() => alignmentDvbSubDestinationSettingsSchema)),
      applyFontColor: s.optional(s.lazy(() => applyFontColorDvbSubDestinationSettingsSchema)),
      backgroundColor: s.optional(s.lazy(() => backgroundColorSchema)),
      backgroundOpacity: s.optional(s.int()),
      ddsHandling: s.optional(s.lazy(() => ddsHandlingSchema)),
      ddsXCoordinate: s.optional(s.int()),
      ddsYCoordinate: s.optional(s.int()),
      fallbackFont: s.optional(s.lazy(() => fallbackFontSchema)),
      fontColor: s.optional(s.lazy(() => fontColorDvbSubDestinationSettingsSchema)),
      fontFileBold: s.optional(s.string()),
      fontFileBoldItalic: s.optional(s.string()),
      fontFileItalic: s.optional(s.string()),
      fontFileRegular: s.optional(s.string()),
      fontOpacity: s.optional(s.int()),
      fontResolution: s.optional(s.int()),
      fontScript: s.optional(s.lazy(() => fontScriptDvbSubDestinationSettingsSchema)),
      fontSize: s.optional(s.int()),
      height: s.optional(s.int()),
      hexFontColor: s.optional(s.string()),
      outlineColor: s.optional(s.lazy(() => outlineColorDvbSubDestinationSettingsSchema)),
      outlineSize: s.optional(s.int()),
      shadowColor: s.optional(s.lazy(() => shadowColorDvbSubDestinationSettingsSchema)),
      shadowOpacity: s.optional(s.int()),
      shadowXOffset: s.optional(s.int()),
      shadowYOffset: s.optional(s.int()),
      stylePassthrough: s.optional(s.lazy(() => stylePassthroughSchema)),
      subtitlingType: s.optional(s.lazy(() => subtitlingTypeSchema)),
      teletextSpacing: s.optional(s.lazy(() => teletextSpacingDvbSubDestinationSettingsSchema)),
      width: s.optional(s.int()),
      xPosition: s.optional(s.int()),
      yPosition: s.optional(s.int()),
      _keysMap: {
        alignment: "Alignment",
        applyFontColor: "ApplyFontColor",
        backgroundColor: "BackgroundColor",
        backgroundOpacity: "BackgroundOpacity",
        ddsHandling: "DdsHandling",
        ddsXCoordinate: "DdsXCoordinate",
        ddsYCoordinate: "DdsYCoordinate",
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
        height: "Height",
        hexFontColor: "HexFontColor",
        outlineColor: "OutlineColor",
        outlineSize: "OutlineSize",
        shadowColor: "ShadowColor",
        shadowOpacity: "ShadowOpacity",
        shadowXOffset: "ShadowXOffset",
        shadowYOffset: "ShadowYOffset",
        stylePassthrough: "StylePassthrough",
        subtitlingType: "SubtitlingType",
        teletextSpacing: "TeletextSpacing",
        width: "Width",
        xPosition: "XPosition",
        yPosition: "YPosition",
      },
    },
    { additionalProperties: s.json() },
  );
