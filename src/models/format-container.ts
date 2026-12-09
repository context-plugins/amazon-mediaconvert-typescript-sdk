import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of your media file. For example: MP4, QuickTime (MOV), Matroska (MKV), WebM, MXF,
 * Wave, AVI, MPEG-TS, MPEG-PS, MP3, FLAC, ASF (Windows Media / WMA), OGG, 3GP, 3G2, AAC (raw ADTS),
 * AC-3, or Enhanced AC-3 (E-AC-3). Note that this will be blank if your media file has a format
 * that the MediaConvert Probe operation does not recognize.
 */
export const FormatContainer = {
  Mp4: "mp4",
  Quicktime: "quicktime",
  Matroska: "matroska",
  Webm: "webm",
  Mxf: "mxf",
  Wave: "wave",
  Avi: "avi",
  Mpegts: "mpegts",
  Mpegps: "mpegps",
  Mp3: "mp3",
  Flac: "flac",
  Asf: "asf",
  Ogg: "ogg",
  ThreeGp: "three_gp",
  ThreeG2: "three_g2",
  Aac: "aac",
  Ac3: "ac3",
  Eac3: "eac3",
} as const;
export type FormatContainer = (typeof FormatContainer)[keyof typeof FormatContainer] | (string & {});

export const formatContainerSchema: EnumSchema<FormatContainer> = s.enumOf<FormatContainer>(FormatContainer);
