import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioBufferModelSchema, type AudioBufferModel } from "./audio-buffer-model.js";
import { audioDurationSchema, type AudioDuration } from "./audio-duration.js";
import { bufferModelSchema, type BufferModel } from "./buffer-model.js";
import { dataPtsControlSchema, type DataPtsControl } from "./data-pts-control.js";
import { dvbNitSettingsSchema, type DvbNitSettings } from "./dvb-nit-settings.js";
import { dvbSdtSettingsSchema, type DvbSdtSettings } from "./dvb-sdt-settings.js";
import { dvbTdtSettingsSchema, type DvbTdtSettings } from "./dvb-tdt-settings.js";
import { ebpAudioIntervalSchema, type EbpAudioInterval } from "./ebp-audio-interval.js";
import { ebpPlacementSchema, type EbpPlacement } from "./ebp-placement.js";
import { esRateInPesSchema, type EsRateInPes } from "./es-rate-in-pes.js";
import { forceTsVideoEbpOrderSchema, type ForceTsVideoEbpOrder } from "./force-ts-video-ebp-order.js";
import {
  klvMetadataM2TsSettingsSchema,
  type KlvMetadataM2TsSettings,
} from "./klv-metadata-m2-ts-settings.js";
import { m2TsScte35EsamSchema, type M2TsScte35Esam } from "./m2-ts-scte35-esam.js";
import { nielsenId3Schema, type NielsenId3 } from "./nielsen-id3.js";
import { pcrControlSchema, type PcrControl } from "./pcr-control.js";
import { preventBufferUnderflowSchema, type PreventBufferUnderflow } from "./prevent-buffer-underflow.js";
import { ptsOffsetModeSchema, type PtsOffsetMode } from "./pts-offset-mode.js";
import { rateModeSchema, type RateMode } from "./rate-mode.js";
import {
  scte35SourceM2TsSettingsSchema,
  type Scte35SourceM2TsSettings,
} from "./scte35-source-m2-ts-settings.js";
import { segmentationMarkersSchema, type SegmentationMarkers } from "./segmentation-markers.js";
import { segmentationStyleSchema, type SegmentationStyle } from "./segmentation-style.js";

export type M2TsSettings = {
  /** Selects between the DVB and ATSC buffer models for Dolby Digital audio. */
  audioBufferModel?: AudioBufferModel;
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
   * Specify the packet identifiers (PIDs) for any elementary audio streams you include in this
   * output. Specify multiple PIDs as a JSON array. Default is the range 482-492.
   */
  audioPids?: number[];
  /**
   * Manually specify the difference in PTS offset that will be applied to the audio track, in
   * seconds or milliseconds, when you set PTS offset to Seconds or Milliseconds. Enter an integer
   * from -10000 to 10000. Leave blank to keep the default value 0.
   */
  audioPtsOffsetDelta?: number;
  /**
   * Specify the output bitrate of the transport stream in bits per second. Setting to 0 lets the
   * muxer automatically determine the appropriate bitrate. Other common values are 3750000,
   * 7500000, and 15000000.
   */
  bitrate?: number;
  /**
   * Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex
   * buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be
   * able to play back the stream without interruptions.
   */
  bufferModel?: BufferModel;
  /**
   * If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation
   * Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops
   * captions and data packets with lesser PTS values). Keep the default value to allow all PTS
   * values.
   */
  dataPtsControl?: DataPtsControl;
  dvbNitSettings?: DvbNitSettings;
  dvbSdtSettings?: DvbSdtSettings;
  /**
   * Specify the packet identifiers (PIDs) for DVB subtitle data included in this output. Specify
   * multiple PIDs as a JSON array. Default is the range 460-479.
   */
  dvbSubPids?: number[];
  dvbTdtSettings?: DvbTdtSettings;
  /**
   * Specify the packet identifier (PID) for DVB teletext data you include in this output. Default
   * is 499.
   */
  dvbTeletextPid?: number;
  /**
   * When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4.
   * The interval between these additional markers will be fixed, and will be slightly shorter than
   * the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be
   * inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is
   * EBP or EBP_LEGACY).
   */
  ebpAudioInterval?: EbpAudioInterval;
  /**
   * Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or
   * on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is
   * selected (segmentationMarkers is EBP or EBP_LEGACY).
   */
  ebpPlacement?: EbpPlacement;
  /** Controls whether to include the ES Rate field in the PES header. */
  esRateInPes?: EsRateInPes;
  /**
   * Keep the default value unless you know that your audio EBP markers are incorrectly appearing
   * before your video EBP markers. To correct this problem, set this value to Force.
   */
  forceTsVideoEbpOrder?: ForceTsVideoEbpOrder;
  /** The length, in seconds, of each fragment. Only used with EBP markers. */
  fragmentTime?: number;
  /**
   * To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough.
   * MediaConvert reads KLV metadata present in your input and passes it through to the output
   * transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave
   * blank.
   */
  klvMetadata?: KlvMetadataM2TsSettings;
  /**
   * Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted
   * into the transport stream.
   */
  maxPcrInterval?: number;
  /**
   * When set, enforces that Encoder Boundary Points do not come within the specified time interval
   * of each other by looking ahead at input video. If another EBP is going to come in within the
   * specified time interval, the current EBP is not emitted, and the segment is "stretched" to the
   * next marker. The lookahead value does not add latency to the system. The Live Event must be
   * configured elsewhere to create sufficient latency to make the lookahead accurate.
   */
  minEbpInterval?: number;
  /**
   * If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and
   * an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3?: NielsenId3;
  /**
   * Value in bits per second of extra null packets to insert into the transport stream. This can be
   * used if a downstream encryption system requires periodic null packets.
   */
  nullPacketBitrate?: number;
  /** The number of milliseconds between instances of this table in the output transport stream. */
  patInterval?: number;
  /**
   * When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every
   * Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same
   * as the video or audio elementary stream.
   */
  pcrControl?: PcrControl;
  /**
   * Specify the packet identifier (PID) for the program clock reference (PCR) in this output. If
   * you do not specify a value, the service will use the value for Video PID.
   */
  pcrPid?: number;
  /**
   * Specify the number of milliseconds between instances of the program map table (PMT) in the
   * output transport stream.
   */
  pmtInterval?: number;
  /** Specify the packet identifier (PID) for the program map table (PMT) itself. Default is 480. */
  pmtPid?: number;
  /**
   * Specify whether MediaConvert automatically attempts to prevent decoder buffer underflows in
   * your transport stream output. Use if you are seeing decoder buffer underflows in your output
   * and are unable to increase your transport stream's bitrate. For most workflows: We recommend
   * that you keep the default value, Disabled. To prevent decoder buffer underflows in your output,
   * when possible: Choose Enabled. Note that if MediaConvert prevents a decoder buffer underflow in
   * your output, output video quality is reduced and your job will take longer to complete.
   */
  preventBufferUnderflow?: PreventBufferUnderflow;
  /** Specify the packet identifier (PID) of the private metadata stream. Default is 503. */
  privateMetadataPid?: number;
  /**
   * Use Program number to specify the program number used in the program map table (PMT) for this
   * output. Default is 1. Program numbers and program map tables are parts of MPEG-2 transport
   * stream containers, used for organizing data.
   */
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
  /**
   * When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set
   * to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up
   * to that bitrate.
   */
  rateMode?: RateMode;
  scte35Esam?: M2TsScte35Esam;
  /** Specify the packet identifier (PID) of the SCTE-35 stream in the transport stream. */
  scte35Pid?: number;
  /**
   * For SCTE-35 markers from your input-- Choose Passthrough if you want SCTE-35 markers that
   * appear in your input to also appear in this output. Choose None if you don't want SCTE-35
   * markers in this output. When your input is an HLS manifest, choose Manifest cues to pass
   * through CUE markers in your HLS manifest as segment boundaries and SCTE-35 markers in this
   * output at each EXT-X-CUE-OUT splice point in the input manifest. For SCTE-35 markers from an
   * ESAM XML document-- Choose None. Also provide the ESAM XML as a string in the setting Signal
   * processing notification XML. Also enable ESAM SCTE-35
   */
  scte35Source?: Scte35SourceM2TsSettings;
  /**
   * Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random
   * Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current
   * timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of
   * segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable
   * specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the
   * adaptation field using a legacy proprietary format.
   */
  segmentationMarkers?: SegmentationMarkers;
  /**
   * The segmentation style parameter controls how segmentation markers are inserted into the
   * transport stream. With avails, it is possible that segments may be truncated, which can
   * influence where future segmentation markers are inserted. When a segmentation style of
   * "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the
   * segmentation cadence. This means the subsequent segment will have a duration of of
   * $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a
   * segment is truncated due to an avail, we will not reset the segmentat
   */
  segmentationStyle?: SegmentationStyle;
  /** Specify the length, in seconds, of each segment. Required unless markers is set to _none_. */
  segmentationTime?: number;
  /** Packet Identifier (PID) of the ID3 metadata stream in the transport stream. */
  timedMetadataPid?: number;
  /**
   * Specify the ID for the transport stream itself in the program map table for this output.
   * Transport stream IDs and program map tables are parts of MPEG-2 transport stream containers,
   * used for organizing data.
   */
  transportStreamId?: number;
  /** Specify the packet identifier (PID) of the elementary video stream in the transport stream. */
  videoPid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const m2TsSettingsSchema: Schema<M2TsSettings> = s.object<M2TsSettings>(
  {
    audioBufferModel: s.optional(s.lazy(() => audioBufferModelSchema)),
    audioDuration: s.optional(s.lazy(() => audioDurationSchema)),
    audioFramesPerPes: s.optional(s.int()),
    audioPids: s.optional(s.array(s.int())),
    audioPtsOffsetDelta: s.optional(s.int()),
    bitrate: s.optional(s.int()),
    bufferModel: s.optional(s.lazy(() => bufferModelSchema)),
    dataPtsControl: s.optional(s.lazy(() => dataPtsControlSchema)),
    dvbNitSettings: s.optional(s.lazy(() => dvbNitSettingsSchema)),
    dvbSdtSettings: s.optional(s.lazy(() => dvbSdtSettingsSchema)),
    dvbSubPids: s.optional(s.array(s.int())),
    dvbTdtSettings: s.optional(s.lazy(() => dvbTdtSettingsSchema)),
    dvbTeletextPid: s.optional(s.int()),
    ebpAudioInterval: s.optional(s.lazy(() => ebpAudioIntervalSchema)),
    ebpPlacement: s.optional(s.lazy(() => ebpPlacementSchema)),
    esRateInPes: s.optional(s.lazy(() => esRateInPesSchema)),
    forceTsVideoEbpOrder: s.optional(s.lazy(() => forceTsVideoEbpOrderSchema)),
    fragmentTime: s.optional(s.float64()),
    klvMetadata: s.optional(s.lazy(() => klvMetadataM2TsSettingsSchema)),
    maxPcrInterval: s.optional(s.int()),
    minEbpInterval: s.optional(s.int()),
    nielsenId3: s.optional(s.lazy(() => nielsenId3Schema)),
    nullPacketBitrate: s.optional(s.float64()),
    patInterval: s.optional(s.int()),
    pcrControl: s.optional(s.lazy(() => pcrControlSchema)),
    pcrPid: s.optional(s.int()),
    pmtInterval: s.optional(s.int()),
    pmtPid: s.optional(s.int()),
    preventBufferUnderflow: s.optional(s.lazy(() => preventBufferUnderflowSchema)),
    privateMetadataPid: s.optional(s.int()),
    programNumber: s.optional(s.int()),
    ptsOffset: s.optional(s.int()),
    ptsOffsetMode: s.optional(s.lazy(() => ptsOffsetModeSchema)),
    rateMode: s.optional(s.lazy(() => rateModeSchema)),
    scte35Esam: s.optional(s.lazy(() => m2TsScte35EsamSchema)),
    scte35Pid: s.optional(s.int()),
    scte35Source: s.optional(s.lazy(() => scte35SourceM2TsSettingsSchema)),
    segmentationMarkers: s.optional(s.lazy(() => segmentationMarkersSchema)),
    segmentationStyle: s.optional(s.lazy(() => segmentationStyleSchema)),
    segmentationTime: s.optional(s.float64()),
    timedMetadataPid: s.optional(s.int()),
    transportStreamId: s.optional(s.int()),
    videoPid: s.optional(s.int()),
    _keysMap: {
      audioBufferModel: "AudioBufferModel",
      audioDuration: "AudioDuration",
      audioFramesPerPes: "AudioFramesPerPes",
      audioPids: "AudioPids",
      audioPtsOffsetDelta: "AudioPtsOffsetDelta",
      bitrate: "Bitrate",
      bufferModel: "BufferModel",
      dataPtsControl: "DataPTSControl",
      dvbNitSettings: "DvbNitSettings",
      dvbSdtSettings: "DvbSdtSettings",
      dvbSubPids: "DvbSubPids",
      dvbTdtSettings: "DvbTdtSettings",
      dvbTeletextPid: "DvbTeletextPid",
      ebpAudioInterval: "EbpAudioInterval",
      ebpPlacement: "EbpPlacement",
      esRateInPes: "EsRateInPes",
      forceTsVideoEbpOrder: "ForceTsVideoEbpOrder",
      fragmentTime: "FragmentTime",
      klvMetadata: "KlvMetadata",
      maxPcrInterval: "MaxPcrInterval",
      minEbpInterval: "MinEbpInterval",
      nielsenId3: "NielsenId3",
      nullPacketBitrate: "NullPacketBitrate",
      patInterval: "PatInterval",
      pcrControl: "PcrControl",
      pcrPid: "PcrPid",
      pmtInterval: "PmtInterval",
      pmtPid: "PmtPid",
      preventBufferUnderflow: "PreventBufferUnderflow",
      privateMetadataPid: "PrivateMetadataPid",
      programNumber: "ProgramNumber",
      ptsOffset: "PtsOffset",
      ptsOffsetMode: "PtsOffsetMode",
      rateMode: "RateMode",
      scte35Esam: "Scte35Esam",
      scte35Pid: "Scte35Pid",
      scte35Source: "Scte35Source",
      segmentationMarkers: "SegmentationMarkers",
      segmentationStyle: "SegmentationStyle",
      segmentationTime: "SegmentationTime",
      timedMetadataPid: "TimedMetadataPid",
      transportStreamId: "TransportStreamId",
      videoPid: "VideoPid",
    },
  },
  { additionalProperties: s.json() },
);
