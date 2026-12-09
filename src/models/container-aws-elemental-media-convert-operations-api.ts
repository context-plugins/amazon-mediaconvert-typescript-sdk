import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatContainerSchema, type FormatContainer } from "./format-container.js";
import { trackSchema, type Track } from "./track.js";

export type ContainerAwsElementalMediaConvertOperationsApi = {
  /**
   * The overall bit rate of your media file, in bits per second. This is derived from the file size
   * and duration as (file size in bytes * 8) / duration in seconds.
   */
  bitRate?: number;
  /** The total duration of your media file, in seconds. */
  duration?: number;
  /**
   * The format of your media file. For example: MP4, QuickTime (MOV), Matroska (MKV), WebM, MXF,
   * Wave, AVI, MPEG-TS, MPEG-PS, MP3, FLAC, ASF (Windows Media / WMA), OGG, 3GP, 3G2, AAC (raw
   * ADTS), AC-3, or Enhanced AC-3 (E-AC-3). Note that this will be blank if your media file has a
   * format that the MediaConvert Probe operation does not recognize.
   */
  format?: FormatContainer;
  /**
   * The start timecode of the media file, in HH:MM:SS:FF format (or HH:MM:SS;FF for drop frame
   * timecode). Note that this field is null when the container does not include an embedded start
   * timecode.
   */
  startTimecode?: string;
  /** Details about each track (video, audio, or data) in the media file. */
  tracks?: Track[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerAwsElementalMediaConvertOperationsApiSchema: Schema<ContainerAwsElementalMediaConvertOperationsApi> =
  s.object<ContainerAwsElementalMediaConvertOperationsApi>(
    {
      bitRate: s.optional(s.int()),
      duration: s.optional(s.float64()),
      format: s.optional(s.lazy(() => formatContainerSchema)),
      startTimecode: s.optional(s.string()),
      tracks: s.optional(s.array(s.lazy(() => trackSchema))),
      _keysMap: {
        bitRate: "BitRate",
        duration: "Duration",
        format: "Format",
        startTimecode: "StartTimecode",
        tracks: "Tracks",
      },
    },
    { additionalProperties: s.json() },
  );
