import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the video codec. This must be equal to one of the enum values defined by the object
 * VideoCodec. To passthrough the video stream of your input without any video encoding: Choose
 * Passthrough. More information about passthrough codec support and job settings requirements, see:
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/video-passthrough-feature-restrictions.html
 */
export const CodecVideoCodecSettings = {
  Av1: "AV1",
  AvcIntra: "AVC_INTRA",
  FrameCapture: "FRAME_CAPTURE",
  Gif: "GIF",
  H264: "H_264",
  H265: "H_265",
  Mpeg2: "MPEG2",
  Passthrough: "PASSTHROUGH",
  Prores: "PRORES",
  Uncompressed: "UNCOMPRESSED",
  Vc3: "VC3",
  Vp8: "VP8",
  Vp9: "VP9",
  Xavc: "XAVC",
} as const;
export type CodecVideoCodecSettings =
  | (typeof CodecVideoCodecSettings)[keyof typeof CodecVideoCodecSettings]
  | (string & {});

export const codecVideoCodecSettingsSchema: EnumSchema<CodecVideoCodecSettings> =
  s.enumOf<CodecVideoCodecSettings>(CodecVideoCodecSettings);
