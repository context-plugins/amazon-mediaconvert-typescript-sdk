import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byteRateLimitSchema, type ByteRateLimit } from "./byte-rate-limit.js";
import { captionSourceFramerateSchema, type CaptionSourceFramerate } from "./caption-source-framerate.js";
import { convertPaintToPopSchema, type ConvertPaintToPop } from "./convert-paint-to-pop.js";
import { convert608To708Schema, type Convert608To708 } from "./convert608-to708.js";
import { timeDeltaUnitsSchema, type TimeDeltaUnits } from "./time-delta-units.js";
import { upconvertStlToTeletextSchema, type UpconvertStlToTeletext } from "./upconvert-stl-to-teletext.js";

export type FileSourceSettings = {
  /**
   * Choose whether to limit the byte rate at which your SCC input captions are inserted into your
   * output. To not limit the caption rate: We recommend that you keep the default value, Disabled.
   * MediaConvert inserts captions in your output according to the byte rates listed in the EIA-608
   * specification, typically 2 or 3 caption bytes per frame depending on your output frame rate. To
   * limit your output caption rate: Choose Enabled. Choose this option if your downstream systems
   * require a maximum of 2 caption bytes per frame. Note that this setting has no effect when your
   * output frame rate is 30 or 60.
   */
  byteRateLimit?: ByteRateLimit;
  /**
   * Specify whether this set of input captions appears in your outputs in both 608 and 708 format.
   * If you choose Upconvert, MediaConvert includes the captions data in two ways: it passes the 608
   * data through using the 608 compatibility bytes fields of the 708 wrapper, and it also
   * translates the 608 data into 708.
   */
  convert608To708?: Convert608To708;
  /**
   * Choose the presentation style of your input SCC captions. To use the same presentation style as
   * your input: Keep the default value, Disabled. To convert paint-on captions to pop-on: Choose
   * Enabled. We also recommend that you choose Enabled if you notice additional repeated lines in
   * your output captions.
   */
  convertPaintToPop?: ConvertPaintToPop;
  framerate?: CaptionSourceFramerate;
  /**
   * External caption file used for loading captions. Accepted file extensions are 'scc', 'ttml',
   * 'dfxp', 'stl', 'srt', 'xml', 'smi', 'webvtt', and 'vtt'.
   */
  sourceFile?: string;
  /**
   * Optional. Use this setting when you need to adjust the sync between your sidecar captions and
   * your video. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/time-delta-use-cases.html. Enter a positive
   * or negative number to modify the times in the captions file. For example, type 15 to add 15
   * seconds to all the times in the captions file. Type -5 to subtract 5 seconds from the times in
   * the captions file. You can optionally specify your time delta in milliseconds instead of
   * seconds. When you do so, set the related setting, Time delta units to Milliseconds. Note that,
   * wh
   */
  timeDelta?: number;
  /**
   * When you use the setting Time delta to adjust the sync between your sidecar captions and your
   * video, use this setting to specify the units for the delta that you specify. When you don't
   * specify a value for Time delta units, MediaConvert uses seconds by default.
   */
  timeDeltaUnits?: TimeDeltaUnits;
  /**
   * Specify whether this set of input captions appears in your outputs in both STL and Teletext
   * format. If you choose Upconvert, MediaConvert includes the captions data in two ways: it passes
   * the STL data through using the Teletext compatibility bytes fields of the Teletext wrapper, and
   * it also translates the STL data into Teletext.
   */
  upconvertStlToTeletext?: UpconvertStlToTeletext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSourceSettingsSchema: Schema<FileSourceSettings> = s.object<FileSourceSettings>(
  {
    byteRateLimit: s.optional(s.lazy(() => byteRateLimitSchema)),
    convert608To708: s.optional(s.lazy(() => convert608To708Schema)),
    convertPaintToPop: s.optional(s.lazy(() => convertPaintToPopSchema)),
    framerate: s.optional(s.lazy(() => captionSourceFramerateSchema)),
    sourceFile: s.optional(s.string()),
    timeDelta: s.optional(s.int()),
    timeDeltaUnits: s.optional(s.lazy(() => timeDeltaUnitsSchema)),
    upconvertStlToTeletext: s.optional(s.lazy(() => upconvertStlToTeletextSchema)),
    _keysMap: {
      byteRateLimit: "ByteRateLimit",
      convert608To708: "Convert608To708",
      convertPaintToPop: "ConvertPaintToPop",
      framerate: "Framerate",
      sourceFile: "SourceFile",
      timeDelta: "TimeDelta",
      timeDeltaUnits: "TimeDeltaUnits",
      upconvertStlToTeletext: "UpconvertSTLToTeletext",
    },
  },
  { additionalProperties: s.json() },
);
