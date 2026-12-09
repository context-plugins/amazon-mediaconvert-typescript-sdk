import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { av1SettingsSchema, type Av1Settings } from "./av1-settings.js";
import { avcIntraSettingsSchema, type AvcIntraSettings } from "./avc-intra-settings.js";
import { codecVideoCodecSettingsSchema, type CodecVideoCodecSettings } from "./codec-video-codec-settings.js";
import { frameCaptureSettingsSchema, type FrameCaptureSettings } from "./frame-capture-settings.js";
import { gifSettingsSchema, type GifSettings } from "./gif-settings.js";
import { h264SettingsSchema, type H264Settings } from "./h264-settings.js";
import { h265SettingsSchema, type H265Settings } from "./h265-settings.js";
import { mpeg2SettingsSchema, type Mpeg2Settings } from "./mpeg2-settings.js";
import { passthroughSettingsSchema, type PassthroughSettings } from "./passthrough-settings.js";
import { proresSettingsSchema, type ProresSettings } from "./prores-settings.js";
import { uncompressedSettingsSchema, type UncompressedSettings } from "./uncompressed-settings.js";
import { vc3SettingsSchema, type Vc3Settings } from "./vc3-settings.js";
import { vp8SettingsSchema, type Vp8Settings } from "./vp8-settings.js";
import { vp9SettingsSchema, type Vp9Settings } from "./vp9-settings.js";
import { xavcSettingsSchema, type XavcSettings } from "./xavc-settings.js";

export type VideoCodecSettings = {
  av1Settings?: Av1Settings;
  avcIntraSettings?: AvcIntraSettings;
  /**
   * Specifies the video codec. This must be equal to one of the enum values defined by the object
   * VideoCodec. To passthrough the video stream of your input without any video encoding: Choose
   * Passthrough. More information about passthrough codec support and job settings requirements,
   * see:
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/video-passthrough-feature-restrictions.html
   */
  codec?: CodecVideoCodecSettings;
  frameCaptureSettings?: FrameCaptureSettings;
  gifSettings?: GifSettings;
  h264Settings?: H264Settings;
  h265Settings?: H265Settings;
  mpeg2Settings?: Mpeg2Settings;
  passthroughSettings?: PassthroughSettings;
  proresSettings?: ProresSettings;
  uncompressedSettings?: UncompressedSettings;
  vc3Settings?: Vc3Settings;
  vp8Settings?: Vp8Settings;
  vp9Settings?: Vp9Settings;
  xavcSettings?: XavcSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoCodecSettingsSchema: Schema<VideoCodecSettings> = s.object<VideoCodecSettings>(
  {
    av1Settings: s.optional(s.lazy(() => av1SettingsSchema)),
    avcIntraSettings: s.optional(s.lazy(() => avcIntraSettingsSchema)),
    codec: s.optional(s.lazy(() => codecVideoCodecSettingsSchema)),
    frameCaptureSettings: s.optional(s.lazy(() => frameCaptureSettingsSchema)),
    gifSettings: s.optional(s.lazy(() => gifSettingsSchema)),
    h264Settings: s.optional(s.lazy(() => h264SettingsSchema)),
    h265Settings: s.optional(s.lazy(() => h265SettingsSchema)),
    mpeg2Settings: s.optional(s.lazy(() => mpeg2SettingsSchema)),
    passthroughSettings: s.optional(s.lazy(() => passthroughSettingsSchema)),
    proresSettings: s.optional(s.lazy(() => proresSettingsSchema)),
    uncompressedSettings: s.optional(s.lazy(() => uncompressedSettingsSchema)),
    vc3Settings: s.optional(s.lazy(() => vc3SettingsSchema)),
    vp8Settings: s.optional(s.lazy(() => vp8SettingsSchema)),
    vp9Settings: s.optional(s.lazy(() => vp9SettingsSchema)),
    xavcSettings: s.optional(s.lazy(() => xavcSettingsSchema)),
    _keysMap: {
      av1Settings: "Av1Settings",
      avcIntraSettings: "AvcIntraSettings",
      codec: "Codec",
      frameCaptureSettings: "FrameCaptureSettings",
      gifSettings: "GifSettings",
      h264Settings: "H264Settings",
      h265Settings: "H265Settings",
      mpeg2Settings: "Mpeg2Settings",
      passthroughSettings: "PassthroughSettings",
      proresSettings: "ProresSettings",
      uncompressedSettings: "UncompressedSettings",
      vc3Settings: "Vc3Settings",
      vp8Settings: "Vp8Settings",
      vp9Settings: "Vp9Settings",
      xavcSettings: "XavcSettings",
    },
  },
  { additionalProperties: s.json() },
);
