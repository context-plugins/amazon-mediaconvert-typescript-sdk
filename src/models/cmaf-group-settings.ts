import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientCacheSchema, type ClientCache } from "./client-cache.js";
import { cmafAdditionalManifestSchema, type CmafAdditionalManifest } from "./cmaf-additional-manifest.js";
import { cmafEncryptionSettingsSchema, type CmafEncryptionSettings } from "./cmaf-encryption-settings.js";
import {
  cmafImageBasedTrickPlaySettingsSchema,
  type CmafImageBasedTrickPlaySettings,
} from "./cmaf-image-based-trick-play-settings.js";
import {
  cmafImageBasedTrickPlayVariantSchema,
  type CmafImageBasedTrickPlayVariant,
} from "./cmaf-image-based-trick-play-variant.js";
import { codecSpecificationSchema, type CodecSpecification } from "./codec-specification.js";
import {
  dashAdaptationSetGroupingSchema,
  type DashAdaptationSetGrouping,
} from "./dash-adaptation-set-grouping.js";
import { dashManifestStyleSchema, type DashManifestStyle } from "./dash-manifest-style.js";
import { destinationSettingsSchema, type DestinationSettings } from "./destination-settings.js";
import { imageBasedTrickPlaySchema, type ImageBasedTrickPlay } from "./image-based-trick-play.js";
import { manifestCompressionSchema, type ManifestCompression } from "./manifest-compression.js";
import { manifestDurationFormatSchema, type ManifestDurationFormat } from "./manifest-duration-format.js";
import {
  mpdManifestBandwidthTypeSchema,
  type MpdManifestBandwidthType,
} from "./mpd-manifest-bandwidth-type.js";
import { mpdProfileSchema, type MpdProfile } from "./mpd-profile.js";
import {
  ptsOffsetHandlingForBFramesSchema,
  type PtsOffsetHandlingForBFrames,
} from "./pts-offset-handling-for-bframes.js";
import { segmentControlSchema, type SegmentControl } from "./segment-control.js";
import { segmentLengthControlSchema, type SegmentLengthControl } from "./segment-length-control.js";
import { streamInfResolutionSchema, type StreamInfResolution } from "./stream-inf-resolution.js";
import {
  targetDurationCompatibilityModeSchema,
  type TargetDurationCompatibilityMode,
} from "./target-duration-compatibility-mode.js";
import { videoCompositionOffsetsSchema, type VideoCompositionOffsets } from "./video-composition-offsets.js";
import { writeDashManifestSchema, type WriteDashManifest } from "./write-dash-manifest.js";
import { writeHlsManifestSchema, type WriteHlsManifest } from "./write-hls-manifest.js";
import {
  writeSegmentTimelineInRepresentationSchema,
  type WriteSegmentTimelineInRepresentation,
} from "./write-segment-timeline-in-representation.js";

export type CmafGroupSettings = {
  /**
   * By default, the service creates one top-level .m3u8 HLS manifest and one top -level .mpd DASH
   * manifest for each CMAF output group in your job. These default manifests reference every output
   * in the output group. To create additional top-level manifests that reference a subset of the
   * outputs in the output group, specify a list of them here. For each additional manifest that you
   * specify, the service creates one HLS manifest and one DASH manifest.
   */
  additionalManifests?: CmafAdditionalManifest[];
  /**
   * A partial URI prefix that will be put in the manifest file at the top level BaseURL element.
   * Can be used if streams are delivered from a different URL than the manifest file.
   */
  baseUrl?: string;
  /**
   * Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise,
   * keep the default value Enabled and control caching in your video distribution set up. For
   * example, use the Cache-Control http header.
   */
  clientCache?: ClientCache;
  /** Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation. */
  codecSpecification?: CodecSpecification;
  /**
   * Specify additional criteria for partitioning video outputs into separate AdaptationSets. These
   * criteria are applied on top of the grouping produced by DashManifestStyle.
   */
  dashAdaptationSetGrouping?: DashAdaptationSetGrouping[];
  /**
   * Specify whether MediaConvert generates I-frame only video segments for DASH trick play, also
   * known as trick mode. When specified, the I-frame only video segments are included within an
   * additional AdaptationSet in your DASH output manifest. To generate I-frame only video segments:
   * Enter a name as a text string, up to 256 character long. This name is appended to the end of
   * this output group's base filename, that you specify as part of your destination URI, and used
   * for the I-frame only video segment files. You may also include format identifiers. For more
   * information, see: https://docs.aws.amazo
   */
  dashIFrameTrickPlayNameModifier?: string;
  /**
   * Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a
   * SegmentTimeline for outputs that you also specify a Name modifier for: Keep the default value,
   * Basic. Note that if you do not specify a name modifier for an output, MediaConvert will not
   * write a SegmentTimeline for it. To write a common SegmentTimeline in the video AdaptationSet:
   * Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation
   * that does not share a common timeline. To write a video AdaptationSet for each different output
   * framerate, and a common SegmentTimelin
   */
  dashManifestStyle?: DashManifestStyle;
  /**
   * Use Destination to specify the S3 output location and the output filename base. Destination
   * accepts format identifiers. If you do not specify the base filename in the URI, the service
   * will use the filename of the input file. If your job has multiple inputs, the service uses the
   * filename of the first input file.
   */
  destination?: string;
  destinationSettings?: DestinationSettings;
  encryption?: CmafEncryptionSettings;
  /**
   * Specify the length, in whole seconds, of the mp4 fragments. When you don't specify a value,
   * MediaConvert defaults to 2. Related setting: Use Fragment length control to specify whether the
   * encoder enforces this value strictly.
   */
  fragmentLength?: number;
  /**
   * Specify whether MediaConvert generates images for trick play. Keep the default value, None, to
   * not generate any images. Choose Thumbnail to generate tiled thumbnails. Choose Thumbnail and
   * full frame to generate tiled thumbnails and full-resolution images of single frames. Choose
   * Advanced to customize thumbnail and tile settings for a single trick play variant. Choose
   * Variants to specify multiple trick play variants, each with its own thumbnail and tile
   * settings. When you enable Write HLS manifest, MediaConvert creates a child manifest for each
   * set of images that you generate and adds correspon
   */
  imageBasedTrickPlay?: ImageBasedTrickPlay;
  imageBasedTrickPlaySettings?: CmafImageBasedTrickPlaySettings;
  /**
   * Specify multiple image-based trick play variants. Each entry creates a separate set of JPEG
   * tile images with its own resolution, tile layout, and cadence settings. Set imageBasedTrickPlay
   * to VARIANTS when using this setting.
   */
  imageBasedTrickPlayVariants?: CmafImageBasedTrickPlayVariant[];
  /** When set to GZIP, compresses HLS playlist. */
  manifestCompression?: ManifestCompression;
  /**
   * Indicates whether the output manifest should use floating point values for segment duration.
   */
  manifestDurationFormat?: ManifestDurationFormat;
  /** Minimum time of initially buffered media that is needed to ensure smooth playout. */
  minBufferTime?: number;
  /**
   * Keep this setting at the default value of 0, unless you are troubleshooting a problem with how
   * devices play back the end of your video asset. If you know that player devices are hanging on
   * the final segment of your video because the length of your final segment is too short, use this
   * setting to specify a minimum final segment length, in seconds. Choose a value that is greater
   * than or equal to 1 and less than your segment length. When you specify a value for this
   * setting, the encoder will combine any final segment that is shorter than the length that you
   * specify with the previous segment. For e
   */
  minFinalSegmentLength?: number;
  /**
   * Specify how the value for bandwidth is determined for each video Representation in your output
   * MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible
   * with your downstream player configuration. Max: Use the same value that you specify for Max
   * bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of
   * the encoded video output, in bits per second.
   */
  mpdManifestBandwidthType?: MpdManifestBandwidthType;
  /**
   * Specify whether your DASH profile is on-demand or main. When you choose Main profile, the
   * service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you
   * choose On-demand, the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd.
   * When you choose On-demand, you must also set the output group setting Segment control to Single
   * file.
   */
  mpdProfile?: MpdProfile;
  /**
   * Use this setting only when your output video stream has B-frames, which causes the initial
   * presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify
   * how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match
   * initial PTS when you want MediaConvert to use the initial PTS as the first time stamp in the
   * manifest. Choose Zero-based to have MediaConvert ignore the initial PTS in the video stream and
   * instead write the initial time stamp as zero in the manifest. For outputs that don't have
   * B-frames, the time stamps in your DASH manif
   */
  ptsOffsetHandlingForBFrames?: PtsOffsetHandlingForBFrames;
  /**
   * When set to SINGLE_FILE, a single output file is generated, which is internally segmented using
   * the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files
   * will be created.
   */
  segmentControl?: SegmentControl;
  /**
   * Specify the length, in whole seconds, of each segment. When you don't specify a value,
   * MediaConvert defaults to 10. Related settings: Use Segment length control to specify whether
   * the encoder enforces this value strictly. Use Segment control to specify whether MediaConvert
   * creates separate segment files or one content file that has metadata to mark the segment
   * boundaries.
   */
  segmentLength?: number;
  /**
   * Specify how you want MediaConvert to determine segment lengths in this output group. To use the
   * exact value that you specify under Segment length: Choose Exact. Note that this might result in
   * additional I-frames in the output GOP. To create segment lengths that are a multiple of the
   * GOP: Choose Multiple of GOP. MediaConvert will round up the segment lengths to match the next
   * GOP boundary. To have MediaConvert automatically determine a segment duration that is a
   * multiple of both the audio packets and the frame rates: Choose Match. When you do, also specify
   * a target segment duration under Segmen
   */
  segmentLengthControl?: SegmentLengthControl;
  /**
   * Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.
   */
  streamInfResolution?: StreamInfResolution;
  /**
   * When set to LEGACY, the segment target duration is always rounded up to the nearest integer
   * value above its current value in seconds. When set to SPEC\\_COMPLIANT, the segment target
   * duration is rounded up to the nearest integer value if fraction seconds are greater than or
   * equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if
   * your client needs to ensure that the target duration is always longer than the actual duration
   * of the segment. Some older players may experience interrupted playback when the actual duration
   * of a track in a segment is longer than
   */
  targetDurationCompatibilityMode?: TargetDurationCompatibilityMode;
  /**
   * Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider
   * player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest
   * presentation time may be greater than zero, and sample composition time offsets will increment
   * using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets
   * to Signed. The earliest presentation time will be equal to zero, and sample composition time
   * offsets will increment using signed integers.
   */
  videoCompositionOffsets?: VideoCompositionOffsets;
  /** When set to ENABLED, a DASH MPD manifest will be generated for this output. */
  writeDashManifest?: WriteDashManifest;
  /** When set to ENABLED, an Apple HLS manifest will be generated for this output. */
  writeHlsManifest?: WriteHlsManifest;
  /**
   * When you enable Precise segment duration in DASH manifests, your DASH manifest shows precise
   * segment durations. The segment duration information appears inside the SegmentTimeline element,
   * inside SegmentTemplate at the Representation level. When this feature isn't enabled, the
   * segment durations in your DASH manifest are approximate. The segment duration information
   * appears in the duration attribute of the SegmentTemplate element.
   */
  writeSegmentTimelineInRepresentation?: WriteSegmentTimelineInRepresentation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cmafGroupSettingsSchema: Schema<CmafGroupSettings> = s.object<CmafGroupSettings>(
  {
    additionalManifests: s.optional(s.array(s.lazy(() => cmafAdditionalManifestSchema))),
    baseUrl: s.optional(s.string()),
    clientCache: s.optional(s.lazy(() => clientCacheSchema)),
    codecSpecification: s.optional(s.lazy(() => codecSpecificationSchema)),
    dashAdaptationSetGrouping: s.optional(s.array(s.lazy(() => dashAdaptationSetGroupingSchema))),
    dashIFrameTrickPlayNameModifier: s.optional(s.string()),
    dashManifestStyle: s.optional(s.lazy(() => dashManifestStyleSchema)),
    destination: s.optional(s.string()),
    destinationSettings: s.optional(s.lazy(() => destinationSettingsSchema)),
    encryption: s.optional(s.lazy(() => cmafEncryptionSettingsSchema)),
    fragmentLength: s.optional(s.int()),
    imageBasedTrickPlay: s.optional(s.lazy(() => imageBasedTrickPlaySchema)),
    imageBasedTrickPlaySettings: s.optional(s.lazy(() => cmafImageBasedTrickPlaySettingsSchema)),
    imageBasedTrickPlayVariants: s.optional(s.array(s.lazy(() => cmafImageBasedTrickPlayVariantSchema))),
    manifestCompression: s.optional(s.lazy(() => manifestCompressionSchema)),
    manifestDurationFormat: s.optional(s.lazy(() => manifestDurationFormatSchema)),
    minBufferTime: s.optional(s.int()),
    minFinalSegmentLength: s.optional(s.float64()),
    mpdManifestBandwidthType: s.optional(s.lazy(() => mpdManifestBandwidthTypeSchema)),
    mpdProfile: s.optional(s.lazy(() => mpdProfileSchema)),
    ptsOffsetHandlingForBFrames: s.optional(s.lazy(() => ptsOffsetHandlingForBFramesSchema)),
    segmentControl: s.optional(s.lazy(() => segmentControlSchema)),
    segmentLength: s.optional(s.int()),
    segmentLengthControl: s.optional(s.lazy(() => segmentLengthControlSchema)),
    streamInfResolution: s.optional(s.lazy(() => streamInfResolutionSchema)),
    targetDurationCompatibilityMode: s.optional(s.lazy(() => targetDurationCompatibilityModeSchema)),
    videoCompositionOffsets: s.optional(s.lazy(() => videoCompositionOffsetsSchema)),
    writeDashManifest: s.optional(s.lazy(() => writeDashManifestSchema)),
    writeHlsManifest: s.optional(s.lazy(() => writeHlsManifestSchema)),
    writeSegmentTimelineInRepresentation: s.optional(
      s.lazy(() => writeSegmentTimelineInRepresentationSchema),
    ),
    _keysMap: {
      additionalManifests: "AdditionalManifests",
      baseUrl: "BaseUrl",
      clientCache: "ClientCache",
      codecSpecification: "CodecSpecification",
      dashAdaptationSetGrouping: "DashAdaptationSetGrouping",
      dashIFrameTrickPlayNameModifier: "DashIFrameTrickPlayNameModifier",
      dashManifestStyle: "DashManifestStyle",
      destination: "Destination",
      destinationSettings: "DestinationSettings",
      encryption: "Encryption",
      fragmentLength: "FragmentLength",
      imageBasedTrickPlay: "ImageBasedTrickPlay",
      imageBasedTrickPlaySettings: "ImageBasedTrickPlaySettings",
      imageBasedTrickPlayVariants: "ImageBasedTrickPlayVariants",
      manifestCompression: "ManifestCompression",
      manifestDurationFormat: "ManifestDurationFormat",
      minBufferTime: "MinBufferTime",
      minFinalSegmentLength: "MinFinalSegmentLength",
      mpdManifestBandwidthType: "MpdManifestBandwidthType",
      mpdProfile: "MpdProfile",
      ptsOffsetHandlingForBFrames: "PtsOffsetHandlingForBFrames",
      segmentControl: "SegmentControl",
      segmentLength: "SegmentLength",
      segmentLengthControl: "SegmentLengthControl",
      streamInfResolution: "StreamInfResolution",
      targetDurationCompatibilityMode: "TargetDurationCompatibilityMode",
      videoCompositionOffsets: "VideoCompositionOffsets",
      writeDashManifest: "WriteDashManifest",
      writeHlsManifest: "WriteHlsManifest",
      writeSegmentTimelineInRepresentation: "WriteSegmentTimelineInRepresentation",
    },
  },
  { additionalProperties: s.json() },
);
