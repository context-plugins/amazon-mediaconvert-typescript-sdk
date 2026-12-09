import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { convert608To708Schema, type Convert608To708 } from "./convert608-to708.js";
import { terminateCaptionsSchema, type TerminateCaptions } from "./terminate-captions.js";

export type EmbeddedSourceSettings = {
  /**
   * Specify whether this set of input captions appears in your outputs in both 608 and 708 format.
   * If you choose Upconvert, MediaConvert includes the captions data in two ways: it passes the 608
   * data through using the 608 compatibility bytes fields of the 708 wrapper, and it also
   * translates the 608 data into 708.
   */
  convert608To708?: Convert608To708;
  /**
   * Specifies the 608/708 channel number within the video track from which to extract captions.
   * Unused for passthrough.
   */
  source608ChannelNumber?: number;
  /**
   * Specifies the video track index used for extracting captions. The system only supports one
   * input video track, so this should always be set to '1'.
   */
  source608TrackNumber?: number;
  /**
   * By default, the service terminates any unterminated captions at the end of each input. If you
   * want the caption to continue onto your next input, disable this setting.
   */
  terminateCaptions?: TerminateCaptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddedSourceSettingsSchema: Schema<EmbeddedSourceSettings> = s.object<EmbeddedSourceSettings>(
  {
    convert608To708: s.optional(s.lazy(() => convert608To708Schema)),
    source608ChannelNumber: s.optional(s.int()),
    source608TrackNumber: s.optional(s.int()),
    terminateCaptions: s.optional(s.lazy(() => terminateCaptionsSchema)),
    _keysMap: {
      convert608To708: "Convert608To708",
      source608ChannelNumber: "Source608ChannelNumber",
      source608TrackNumber: "Source608TrackNumber",
      terminateCaptions: "TerminateCaptions",
    },
  },
  { additionalProperties: s.json() },
);
