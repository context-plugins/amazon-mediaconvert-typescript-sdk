import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { convert608To708Schema, type Convert608To708 } from "./convert608-to708.js";
import { terminateCaptionsSchema, type TerminateCaptions } from "./terminate-captions.js";

export type AncillarySourceSettings = {
  /**
   * Specify whether this set of input captions appears in your outputs in both 608 and 708 format.
   * If you choose Upconvert, MediaConvert includes the captions data in two ways: it passes the 608
   * data through using the 608 compatibility bytes fields of the 708 wrapper, and it also
   * translates the 608 data into 708.
   */
  convert608To708?: Convert608To708;
  /**
   * Specifies the 608 channel number in the ancillary data track from which to extract captions.
   * Unused for passthrough.
   */
  sourceAncillaryChannelNumber?: number;
  /**
   * By default, the service terminates any unterminated captions at the end of each input. If you
   * want the caption to continue onto your next input, disable this setting.
   */
  terminateCaptions?: TerminateCaptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ancillarySourceSettingsSchema: Schema<AncillarySourceSettings> =
  s.object<AncillarySourceSettings>(
    {
      convert608To708: s.optional(s.lazy(() => convert608To708Schema)),
      sourceAncillaryChannelNumber: s.optional(s.int()),
      terminateCaptions: s.optional(s.lazy(() => terminateCaptionsSchema)),
      _keysMap: {
        convert608To708: "Convert608To708",
        sourceAncillaryChannelNumber: "SourceAncillaryChannelNumber",
        terminateCaptions: "TerminateCaptions",
      },
    },
    { additionalProperties: s.json() },
  );
