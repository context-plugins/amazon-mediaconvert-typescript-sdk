import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDurationSchema, type AudioDuration } from "./audio-duration.js";
import {
  dataPtsControlM3U8SettingsSchema,
  type DataPtsControlM3U8Settings,
} from "./data-pts-control-m3-u8-settings.js";
import { nielsenId3Schema, type NielsenId3 } from "./nielsen-id3.js";
import { pcrControlM3U8SettingsSchema, type PcrControlM3U8Settings } from "./pcr-control-m3-u8-settings.js";
import { ptsOffsetModeSchema, type PtsOffsetMode } from "./pts-offset-mode.js";
import {
  scte35SourceM3U8SettingsSchema,
  type Scte35SourceM3U8Settings,
} from "./scte35-source-m3-u8-settings.js";
import {
  timedMetadataM3U8SettingsSchema,
  type TimedMetadataM3U8Settings,
} from "./timed-metadata-m3-u8-settings.js";

export type M3U8Settings = {
  /**
   * Specify this setting only when your output will be consumed by a downstream repackaging
   * workflow that is sensitive to very small duration differences between video and audio. For this
   * situation, choose Match video duration. In all other cases, keep the default value, Default
   * codec duration. When you choose Match video duration, MediaConvert pads the output audio
   * streams with silence or trims them to ensure that the total duration of each audio stream is at
   * least as long as the total duration of the video stream. After padding or trimming, the audio
   * stream duration is no more than one frame lon
   */
  audioDuration?: AudioDuration;
  /** The number of audio frames to insert for each PES packet. */
  audioFramesPerPes?: number;
  /**
   * Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple
   * values are accepted, and can be entered in ranges and/or by comma separation.
   */
  audioPids?: number[];
  /**
   * Manually specify the difference in PTS offset that will be applied to the audio track, in
   * seconds or milliseconds, when you set PTS offset to Seconds or Milliseconds. Enter an integer
   * from -10000 to 10000. Leave blank to keep the default value 0.
   */
  audioPtsOffsetDelta?: number;
  /**
   * If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation
   * Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops
   * captions and data packets with lesser PTS values). Keep the default value AUTO to allow all PTS
   * values.
   */
  dataPtsControl?: DataPtsControlM3U8Settings;
  /**
   * Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted
   * into the transport stream.
   */
  maxPcrInterval?: number;
  /**
   * If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and
   * an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3?: NielsenId3;
  /** The number of milliseconds between instances of this table in the output transport stream. */
  patInterval?: number;
  /**
   * When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every
   * Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is
   * the same as the video or audio elementary stream.
   */
  pcrControl?: PcrControlM3U8Settings;
  /**
   * Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no
   * value is given, the encoder will assign the same value as the Video PID.
   */
  pcrPid?: number;
  /** The number of milliseconds between instances of this table in the output transport stream. */
  pmtInterval?: number;
  /** Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. */
  pmtPid?: number;
  /** Packet Identifier (PID) of the private metadata stream in the transport stream. */
  privateMetadataPid?: number;
  /** The value of the program number field in the Program Map Table. */
  programNumber?: number;
  /**
   * Manually specify the initial PTS offset, in seconds, when you set PTS offset to Seconds. Enter
   * an integer from 0 to 3600. Leave blank to keep the default value 2.
   */
  ptsOffset?: number;
  /**
   * Specify the initial presentation timestamp (PTS) offset for your transport stream output. To
   * let MediaConvert automatically determine the initial PTS offset: Keep the default value, Auto.
   * We recommend that you choose Auto for the widest player compatibility. The initial PTS will be
   * at least two seconds and vary depending on your output's bitrate, HRD buffer size and HRD
   * buffer initial fill percentage. To manually specify an initial PTS offset: Choose Seconds or
   * Milliseconds. Then specify the number of seconds or milliseconds with PTS offset.
   */
  ptsOffsetMode?: PtsOffsetMode;
  /** Packet Identifier (PID) of the SCTE-35 stream in the transport stream. */
  scte35Pid?: number;
  /**
   * For SCTE-35 markers from your input-- Choose Passthrough if you want SCTE-35 markers that
   * appear in your input to also appear in this output. Choose None if you don't want SCTE-35
   * markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None if you
   * don't want manifest conditioning. Choose Passthrough and choose Ad markers if you do want
   * manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting
   * Signal processing notification XML. For SCTE-35 markers from your input HLS manifest-- Choose
   * Manifest cues to pass through CUE markers in your HLS
   */
  scte35Source?: Scte35SourceM3U8Settings;
  /**
   * Set ID3 metadata to Passthrough to include ID3 metadata in this output. This includes ID3
   * metadata from the following features: ID3 timestamp period, and Custom ID3 metadata inserter.
   * To exclude this ID3 metadata in this output: set ID3 metadata to None or leave blank.
   */
  timedMetadata?: TimedMetadataM3U8Settings;
  /** Packet Identifier (PID) of the ID3 metadata stream in the transport stream. */
  timedMetadataPid?: number;
  /** The value of the transport stream ID field in the Program Map Table. */
  transportStreamId?: number;
  /** Packet Identifier (PID) of the elementary video stream in the transport stream. */
  videoPid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const m3U8SettingsSchema: Schema<M3U8Settings> = s.object<M3U8Settings>(
  {
    audioDuration: s.optional(s.lazy(() => audioDurationSchema)),
    audioFramesPerPes: s.optional(s.int()),
    audioPids: s.optional(s.array(s.int())),
    audioPtsOffsetDelta: s.optional(s.int()),
    dataPtsControl: s.optional(s.lazy(() => dataPtsControlM3U8SettingsSchema)),
    maxPcrInterval: s.optional(s.int()),
    nielsenId3: s.optional(s.lazy(() => nielsenId3Schema)),
    patInterval: s.optional(s.int()),
    pcrControl: s.optional(s.lazy(() => pcrControlM3U8SettingsSchema)),
    pcrPid: s.optional(s.int()),
    pmtInterval: s.optional(s.int()),
    pmtPid: s.optional(s.int()),
    privateMetadataPid: s.optional(s.int()),
    programNumber: s.optional(s.int()),
    ptsOffset: s.optional(s.int()),
    ptsOffsetMode: s.optional(s.lazy(() => ptsOffsetModeSchema)),
    scte35Pid: s.optional(s.int()),
    scte35Source: s.optional(s.lazy(() => scte35SourceM3U8SettingsSchema)),
    timedMetadata: s.optional(s.lazy(() => timedMetadataM3U8SettingsSchema)),
    timedMetadataPid: s.optional(s.int()),
    transportStreamId: s.optional(s.int()),
    videoPid: s.optional(s.int()),
    _keysMap: {
      audioDuration: "AudioDuration",
      audioFramesPerPes: "AudioFramesPerPes",
      audioPids: "AudioPids",
      audioPtsOffsetDelta: "AudioPtsOffsetDelta",
      dataPtsControl: "DataPTSControl",
      maxPcrInterval: "MaxPcrInterval",
      nielsenId3: "NielsenId3",
      patInterval: "PatInterval",
      pcrControl: "PcrControl",
      pcrPid: "PcrPid",
      pmtInterval: "PmtInterval",
      pmtPid: "PmtPid",
      privateMetadataPid: "PrivateMetadataPid",
      programNumber: "ProgramNumber",
      ptsOffset: "PtsOffset",
      ptsOffsetMode: "PtsOffsetMode",
      scte35Pid: "Scte35Pid",
      scte35Source: "Scte35Source",
      timedMetadata: "TimedMetadata",
      timedMetadataPid: "TimedMetadataPid",
      transportStreamId: "TransportStreamId",
      videoPid: "VideoPid",
    },
  },
  { additionalProperties: s.json() },
);
