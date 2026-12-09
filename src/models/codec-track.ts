import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The codec of the audio or video track, or caption format of the data track. */
export const CodecTrack = {
  Unknown: "UNKNOWN",
  Aac: "AAC",
  Ac3: "AC3",
  Amr: "AMR",
  Eac3: "EAC3",
  Flac: "FLAC",
  Mp2: "MP2",
  Mp3: "MP3",
  Opus: "OPUS",
  Pcm: "PCM",
  Vorbis: "VORBIS",
  Wma: "WMA",
  Wma2: "WMA2",
  Wmapro: "WMAPRO",
  Av1: "AV1",
  Avc: "AVC",
  Dv: "DV",
  H263: "H263",
  Hevc: "HEVC",
  Jpeg2000: "JPEG2000",
  Mjpeg: "MJPEG",
  Mpeg1: "MPEG1",
  Mp4V: "MP4V",
  Mpeg2: "MPEG2",
  Prores: "PRORES",
  Qtrle: "QTRLE",
  Theora: "THEORA",
  Uncompressed: "UNCOMPRESSED",
  Vc1: "VC1",
  Vc3: "VC3",
  Vfw: "VFW",
  Vp8: "VP8",
  Vp9: "VP9",
  C608: "C608",
  C708: "C708",
  Webvtt: "WEBVTT",
} as const;
export type CodecTrack = (typeof CodecTrack)[keyof typeof CodecTrack] | (string & {});

export const codecTrackSchema: EnumSchema<CodecTrack> = s.enumOf<CodecTrack>(CodecTrack);
