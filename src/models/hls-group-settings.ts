import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adMarkerSchema, type AdMarker } from "./ad-marker.js";
import { audioOnlyHeaderSchema, type AudioOnlyHeader } from "./audio-only-header.js";
import { captionLanguageSettingSchema, type CaptionLanguageSetting } from "./caption-language-setting.js";
import {
  captionSegmentLengthControlSchema,
  type CaptionSegmentLengthControl,
} from "./caption-segment-length-control.js";
import { clientCacheSchema, type ClientCache } from "./client-cache.js";
import { codecSpecificationSchema, type CodecSpecification } from "./codec-specification.js";
import { destinationSettingsSchema, type DestinationSettings } from "./destination-settings.js";
import { directoryStructureSchema, type DirectoryStructure } from "./directory-structure.js";
import { hlsAdditionalManifestSchema, type HlsAdditionalManifest } from "./hls-additional-manifest.js";
import {
  hlsCaptionLanguageMappingSchema,
  type HlsCaptionLanguageMapping,
} from "./hls-caption-language-mapping.js";
import { hlsEncryptionSettingsSchema, type HlsEncryptionSettings } from "./hls-encryption-settings.js";
import {
  hlsImageBasedTrickPlaySettingsSchema,
  type HlsImageBasedTrickPlaySettings,
} from "./hls-image-based-trick-play-settings.js";
import {
  hlsImageBasedTrickPlayVariantSchema,
  type HlsImageBasedTrickPlayVariant,
} from "./hls-image-based-trick-play-variant.js";
import {
  imageBasedTrickPlayHlsGroupSettingsSchema,
  type ImageBasedTrickPlayHlsGroupSettings,
} from "./image-based-trick-play-hls-group-settings.js";
import { manifestCompressionSchema, type ManifestCompression } from "./manifest-compression.js";
import { manifestDurationFormatSchema, type ManifestDurationFormat } from "./manifest-duration-format.js";
import { outputSelectionSchema, type OutputSelection } from "./output-selection.js";
import { programDateTimeSchema, type ProgramDateTime } from "./program-date-time.js";
import {
  progressiveWriteHlsManifestSchema,
  type ProgressiveWriteHlsManifest,
} from "./progressive-write-hls-manifest.js";
import {
  segmentControlHlsGroupSettingsSchema,
  type SegmentControlHlsGroupSettings,
} from "./segment-control-hls-group-settings.js";
import { segmentLengthControlSchema, type SegmentLengthControl } from "./segment-length-control.js";
import { streamInfResolutionSchema, type StreamInfResolution } from "./stream-inf-resolution.js";
import {
  targetDurationCompatibilityModeSchema,
  type TargetDurationCompatibilityMode,
} from "./target-duration-compatibility-mode.js";
import { timedMetadataId3FrameSchema, type TimedMetadataId3Frame } from "./timed-metadata-id3-frame.js";

export type HlsGroupSettings = {
  /**
   * Choose one or more ad marker types to decorate your Apple HLS manifest. This setting does not
   * determine whether SCTE-35 markers appear in the outputs themselves.
   */
  adMarkers?: AdMarker[];
  /**
   * By default, the service creates one top-level .m3u8 HLS manifest for each HLS output group in
   * your job. This default manifest references every output in the output group. To create
   * additional top-level manifests that reference a subset of the outputs in the output group,
   * specify a list of them here.
   */
  additionalManifests?: HlsAdditionalManifest[];
  /**
   * Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter
   * playback issues. Keep the default value, Include, to output audio-only headers. Choose Exclude
   * to remove the audio-only headers from your audio segments.
   */
  audioOnlyHeader?: AudioOnlyHeader;
  /**
   * A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used
   * if base manifest is delivered from a different URL than the main .m3u8 file.
   */
  baseUrl?: string;
  /** Language to be used on Caption outputs */
  captionLanguageMappings?: HlsCaptionLanguageMapping[];
  /**
   * Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the
   * manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line
   * is added for each Language Code you specify. Make sure to specify the languages in the order in
   * which they appear in the original source (if the source is embedded format) or the order of the
   * caption selectors (if the source is other than embedded). Otherwise, languages in the manifest
   * will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in
   * the manifest. Omit: Omit any C
   */
  captionLanguageSetting?: CaptionLanguageSetting;
  /**
   * Set Caption segment length control to Match video to create caption segments that align with
   * the video segments from the first video output in this output group. For example, if the video
   * segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default
   * setting, Large segments to create caption segments that are 300 seconds long.
   */
  captionSegmentLengthControl?: CaptionSegmentLengthControl;
  /**
   * Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise,
   * keep the default value Enabled and control caching in your video distribution set up. For
   * example, use the Cache-Control http header.
   */
  clientCache?: ClientCache;
  /** Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation. */
  codecSpecification?: CodecSpecification;
  /**
   * Use Destination to specify the S3 output location and the output filename base. Destination
   * accepts format identifiers. If you do not specify the base filename in the URI, the service
   * will use the filename of the input file. If your job has multiple inputs, the service uses the
   * filename of the first input file.
   */
  destination?: string;
  destinationSettings?: DestinationSettings;
  /** Indicates whether segments should be placed in subdirectories. */
  directoryStructure?: DirectoryStructure;
  encryption?: HlsEncryptionSettings;
  /**
   * Specify whether MediaConvert generates images for trick play. Keep the default value, None, to
   * not generate any images. Choose Thumbnail to generate tiled thumbnails. Choose Thumbnail and
   * full frame to generate tiled thumbnails and full-resolution images of single frames. Choose
   * Advanced to customize thumbnail and tile settings for a single trick play variant. Choose
   * Variants to specify multiple trick play variants, each with its own thumbnail and tile
   * settings. MediaConvert creates a child manifest for each set of images that you generate and
   * adds corresponding entries to the parent manifest.
   */
  imageBasedTrickPlay?: ImageBasedTrickPlayHlsGroupSettings;
  imageBasedTrickPlaySettings?: HlsImageBasedTrickPlaySettings;
  /**
   * Specify multiple image-based trick play variants. Each entry creates a separate set of JPEG
   * tile images with its own resolution, tile layout, and cadence settings. Set imageBasedTrickPlay
   * to VARIANTS when using this setting.
   */
  imageBasedTrickPlayVariants?: HlsImageBasedTrickPlayVariant[];
  /** When set to GZIP, compresses HLS playlist. */
  manifestCompression?: ManifestCompression;
  /**
   * Indicates whether the output manifest should use floating point values for segment duration.
   */
  manifestDurationFormat?: ManifestDurationFormat;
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
   * When set, Minimum Segment Size is enforced by looking ahead and back within the specified range
   * for a nearby avail and extending the segment size if needed.
   */
  minSegmentLength?: number;
  /** Indicates whether the .m3u8 manifest file should be generated for this HLS output group. */
  outputSelection?: OutputSelection;
  /**
   * Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is
   * calculated as follows: either the program date and time are initialized using the input
   * timecode source, or the time is initialized using the input timecode source and the date is
   * initialized using the timestamp_offset.
   */
  programDateTime?: ProgramDateTime;
  /** Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds. */
  programDateTimePeriod?: number;
  /**
   * Specify whether MediaConvert generates HLS manifests while your job is running or when your job
   * is complete. To generate HLS manifests while your job is running: Choose Enabled. Use if you
   * want to play back your content as soon as it's available. MediaConvert writes the parent and
   * child manifests after the first three media segments are written to your destination S3 bucket.
   * It then writes new updated manifests after each additional segment is written. The parent
   * manifest includes the latest BANDWIDTH and AVERAGE-BANDWIDTH attributes, and child manifests
   * include the latest available media segm
   */
  progressiveWriteHlsManifest?: ProgressiveWriteHlsManifest;
  /**
   * When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses
   * #EXT-X-BYTERANGE tags to index segment for playback.
   */
  segmentControl?: SegmentControlHlsGroupSettings;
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
   * Specify the number of segments to write to a subdirectory before starting a new one. You must
   * also set Directory structure to Subdirectory per stream for this setting to have an effect.
   */
  segmentsPerSubdirectory?: number;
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
   * Specify the type of the ID3 frame to use for ID3 timestamps in your output. To include ID3
   * timestamps: Specify PRIV or TDRL and set ID3 metadata to Passthrough. To exclude ID3
   * timestamps: Set ID3 timestamp frame type to None.
   */
  timedMetadataId3Frame?: TimedMetadataId3Frame;
  /**
   * Specify the interval in seconds to write ID3 timestamps in your output. The first timestamp
   * starts at the output timecode and date, and increases incrementally with each ID3 timestamp. To
   * use the default interval of 10 seconds: Leave blank. To include this metadata in your output:
   * Set ID3 timestamp frame type to PRIV or TDRL, and set ID3 metadata to Passthrough.
   */
  timedMetadataId3Period?: number;
  /** Provides an extra millisecond delta offset to fine tune the timestamps. */
  timestampDeltaMilliseconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsGroupSettingsSchema: Schema<HlsGroupSettings> = s.object<HlsGroupSettings>(
  {
    adMarkers: s.optional(s.array(s.lazy(() => adMarkerSchema))),
    additionalManifests: s.optional(s.array(s.lazy(() => hlsAdditionalManifestSchema))),
    audioOnlyHeader: s.optional(s.lazy(() => audioOnlyHeaderSchema)),
    baseUrl: s.optional(s.string()),
    captionLanguageMappings: s.optional(s.array(s.lazy(() => hlsCaptionLanguageMappingSchema))),
    captionLanguageSetting: s.optional(s.lazy(() => captionLanguageSettingSchema)),
    captionSegmentLengthControl: s.optional(s.lazy(() => captionSegmentLengthControlSchema)),
    clientCache: s.optional(s.lazy(() => clientCacheSchema)),
    codecSpecification: s.optional(s.lazy(() => codecSpecificationSchema)),
    destination: s.optional(s.string()),
    destinationSettings: s.optional(s.lazy(() => destinationSettingsSchema)),
    directoryStructure: s.optional(s.lazy(() => directoryStructureSchema)),
    encryption: s.optional(s.lazy(() => hlsEncryptionSettingsSchema)),
    imageBasedTrickPlay: s.optional(s.lazy(() => imageBasedTrickPlayHlsGroupSettingsSchema)),
    imageBasedTrickPlaySettings: s.optional(s.lazy(() => hlsImageBasedTrickPlaySettingsSchema)),
    imageBasedTrickPlayVariants: s.optional(s.array(s.lazy(() => hlsImageBasedTrickPlayVariantSchema))),
    manifestCompression: s.optional(s.lazy(() => manifestCompressionSchema)),
    manifestDurationFormat: s.optional(s.lazy(() => manifestDurationFormatSchema)),
    minFinalSegmentLength: s.optional(s.float64()),
    minSegmentLength: s.optional(s.int()),
    outputSelection: s.optional(s.lazy(() => outputSelectionSchema)),
    programDateTime: s.optional(s.lazy(() => programDateTimeSchema)),
    programDateTimePeriod: s.optional(s.int()),
    progressiveWriteHlsManifest: s.optional(s.lazy(() => progressiveWriteHlsManifestSchema)),
    segmentControl: s.optional(s.lazy(() => segmentControlHlsGroupSettingsSchema)),
    segmentLength: s.optional(s.int()),
    segmentLengthControl: s.optional(s.lazy(() => segmentLengthControlSchema)),
    segmentsPerSubdirectory: s.optional(s.int()),
    streamInfResolution: s.optional(s.lazy(() => streamInfResolutionSchema)),
    targetDurationCompatibilityMode: s.optional(s.lazy(() => targetDurationCompatibilityModeSchema)),
    timedMetadataId3Frame: s.optional(s.lazy(() => timedMetadataId3FrameSchema)),
    timedMetadataId3Period: s.optional(s.int()),
    timestampDeltaMilliseconds: s.optional(s.int()),
    _keysMap: {
      adMarkers: "AdMarkers",
      additionalManifests: "AdditionalManifests",
      audioOnlyHeader: "AudioOnlyHeader",
      baseUrl: "BaseUrl",
      captionLanguageMappings: "CaptionLanguageMappings",
      captionLanguageSetting: "CaptionLanguageSetting",
      captionSegmentLengthControl: "CaptionSegmentLengthControl",
      clientCache: "ClientCache",
      codecSpecification: "CodecSpecification",
      destination: "Destination",
      destinationSettings: "DestinationSettings",
      directoryStructure: "DirectoryStructure",
      encryption: "Encryption",
      imageBasedTrickPlay: "ImageBasedTrickPlay",
      imageBasedTrickPlaySettings: "ImageBasedTrickPlaySettings",
      imageBasedTrickPlayVariants: "ImageBasedTrickPlayVariants",
      manifestCompression: "ManifestCompression",
      manifestDurationFormat: "ManifestDurationFormat",
      minFinalSegmentLength: "MinFinalSegmentLength",
      minSegmentLength: "MinSegmentLength",
      outputSelection: "OutputSelection",
      programDateTime: "ProgramDateTime",
      programDateTimePeriod: "ProgramDateTimePeriod",
      progressiveWriteHlsManifest: "ProgressiveWriteHlsManifest",
      segmentControl: "SegmentControl",
      segmentLength: "SegmentLength",
      segmentLengthControl: "SegmentLengthControl",
      segmentsPerSubdirectory: "SegmentsPerSubdirectory",
      streamInfResolution: "StreamInfResolution",
      targetDurationCompatibilityMode: "TargetDurationCompatibilityMode",
      timedMetadataId3Frame: "TimedMetadataId3Frame",
      timedMetadataId3Period: "TimedMetadataId3Period",
      timestampDeltaMilliseconds: "TimestampDeltaMilliseconds",
    },
  },
  { additionalProperties: s.json() },
);
