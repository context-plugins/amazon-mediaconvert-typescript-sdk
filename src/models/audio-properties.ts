import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  frameRateAwsElementalMediaConvertOperationsApiSchema,
  type FrameRateAwsElementalMediaConvertOperationsApi,
} from "./frame-rate-aws-elemental-media-convert-operations-api.js";

export type AudioProperties = {
  /**
   * The bit depth of the audio track. This value is exact for PCM and FLAC audio. For lossy codecs,
   * such as AAC, AC-3, and E-AC-3, it is a nominal value and should be treated as approximate.
   */
  bitDepth?: number;
  /** The bit rate of the audio track, in bits per second. */
  bitRate?: number;
  /**
   * The audio channel layout of the track, such as "mono", "stereo", "5.1", or "7.1". Object-based
   * or immersive audio is reported as "5.1.4" or "7.1.4". The layout is exact for AC-3 and E-AC-3
   * audio. For other codecs, it is inferred from the channel count and should be treated as
   * approximate.
   */
  channelLayout?: string;
  /** The number of audio channels in the audio track. */
  channels?: number;
  frameRate?: FrameRateAwsElementalMediaConvertOperationsApi;
  /** The language code of the audio track, in three character ISO 639-3 format. */
  languageCode?: string;
  /**
   * The number of audio objects in an object-based or immersive audio track. This field is present
   * for codecs that support object-based audio, such as E-AC-3 with Joint Object Coding (JOC) or
   * IAMF. This field is null when the audio track does not contain object-based audio metadata.
   */
  objectCount?: number;
  /** The sample rate of the audio track. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioPropertiesSchema: Schema<AudioProperties> = s.object<AudioProperties>(
  {
    bitDepth: s.optional(s.int()),
    bitRate: s.optional(s.int()),
    channelLayout: s.optional(s.string()),
    channels: s.optional(s.int()),
    frameRate: s.optional(s.lazy(() => frameRateAwsElementalMediaConvertOperationsApiSchema)),
    languageCode: s.optional(s.string()),
    objectCount: s.optional(s.int()),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      bitDepth: "BitDepth",
      bitRate: "BitRate",
      channelLayout: "ChannelLayout",
      channels: "Channels",
      frameRate: "FrameRate",
      languageCode: "LanguageCode",
      objectCount: "ObjectCount",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
