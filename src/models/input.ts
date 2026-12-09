import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedInputFilterSettingsSchema,
  type AdvancedInputFilterSettings,
} from "./advanced-input-filter-settings.js";
import { advancedInputFilterSchema, type AdvancedInputFilter } from "./advanced-input-filter.js";
import { audioSelectorGroupSchema, type AudioSelectorGroup } from "./audio-selector-group.js";
import { audioSelectorSchema, type AudioSelector } from "./audio-selector.js";
import { captionSelectorSchema, type CaptionSelector } from "./caption-selector.js";
import { deblockFilterSchema, type DeblockFilter } from "./deblock-filter.js";
import { denoiseFilterSchema, type DenoiseFilter } from "./denoise-filter.js";
import { dynamicAudioSelectorSchema, type DynamicAudioSelector } from "./dynamic-audio-selector.js";
import { filterEnableSchema, type FilterEnable } from "./filter-enable.js";
import { imageInserterSchema, type ImageInserter } from "./image-inserter.js";
import { inputClippingSchema, type InputClipping } from "./input-clipping.js";
import { inputDecryptionSettingsSchema, type InputDecryptionSettings } from "./input-decryption-settings.js";
import { inputScanTypeSchema, type InputScanType } from "./input-scan-type.js";
import { inputTamsSettingsSchema, type InputTamsSettings } from "./input-tams-settings.js";
import { inputVideoGeneratorSchema, type InputVideoGenerator } from "./input-video-generator.js";
import { multiViewSettingsSchema, type MultiViewSettings } from "./multi-view-settings.js";
import { psiControlSchema, type PsiControl } from "./psi-control.js";
import { rectangleSchema, type Rectangle } from "./rectangle.js";
import { timecodeSourceSchema, type TimecodeSource } from "./timecode-source.js";
import { videoOverlaySchema, type VideoOverlay } from "./video-overlay.js";
import { videoSelectorSchema, type VideoSelector } from "./video-selector.js";

export type Input = {
  /**
   * Use to remove noise, blocking, blurriness, or ringing from your input as a pre-filter step
   * before encoding. The Advanced input filter removes more types of compression artifacts and is
   * an improvement when compared to basic Deblock and Denoise filters. To remove video compression
   * artifacts from your input and improve the video quality: Choose Enabled. Additionally, this
   * filter can help increase the video quality of your output relative to its bitrate, since noisy
   * inputs are more complex and require more bits to encode. To help restore loss of detail after
   * applying the filter, you can optionally
   */
  advancedInputFilter?: AdvancedInputFilter;
  advancedInputFilterSettings?: AdvancedInputFilterSettings;
  /**
   * Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them
   * to a single output audio tab. Note that, if you're working with embedded audio, it's simpler to
   * assign multiple input tracks into a single audio selector rather than use an audio selector
   * group.
   */
  audioSelectorGroups?: Record<string, AudioSelectorGroup>;
  /**
   * Use Audio selectors to specify a track or set of tracks from the input that you will use in
   * your outputs. You can use multiple Audio selectors per input.
   */
  audioSelectors?: Record<string, AudioSelector>;
  /**
   * Use captions selectors to specify the captions data from your input that you use in your
   * outputs. You can use up to 100 captions selectors per input.
   */
  captionSelectors?: Record<string, CaptionSelector>;
  crop?: Rectangle;
  /**
   * Enable Deblock to produce smoother motion in the output. Default is disabled. Only manually
   * controllable for MPEG2 and uncompressed video inputs.
   */
  deblockFilter?: DeblockFilter;
  decryptionSettings?: InputDecryptionSettings;
  /**
   * Enable Denoise to filter noise from the input. Default is disabled. Only applicable to MPEG2,
   * H.264, H.265, and uncompressed video inputs.
   */
  denoiseFilter?: DenoiseFilter;
  /**
   * Use this setting only when your video source has Dolby Vision studio mastering metadata that is
   * carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file.
   * MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision
   * preprocessing. When you specify a file here and your input also has interleaved global and
   * frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the
   * metadata from this external XML file. Note that your IAM service role must grant MediaConvert
   * read permissions to this file. For more information
   */
  dolbyVisionMetadataXml?: string;
  /**
   * Use Dynamic audio selectors when you do not know the track layout of your source when you
   * submit your job, but want to select multiple audio tracks. When you include an audio track in
   * your output and specify this Dynamic audio selector as the Audio source, MediaConvert creates
   * an output audio track for each dynamically selected track. Note that when you include a Dynamic
   * audio selector for two or more inputs, each input must have the same number of audio tracks and
   * audio channels.
   */
  dynamicAudioSelectors?: Record<string, DynamicAudioSelector>;
  /**
   * Specify the source file for your transcoding job. You can use multiple inputs in a single job.
   * The service concatenates these inputs, in the order that you specify them in the job, to create
   * the outputs. For standard inputs, provide the path to your S3, HTTP, or HTTPS source file. For
   * example, s3://amzn-s3-demo-bucket/input.mp4 for an Amazon S3 input or
   * https://example.com/input.mp4 for an HTTPS input. For TAMS inputs, specify the HTTPS endpoint
   * of your TAMS server. For example, https://tams-server.example.com . When you do, also specify
   * Source ID, Timerange, GAP handling, and the Authorizatio
   */
  fileInput?: string;
  /**
   * Specify whether to apply input filtering to improve the video quality of your input. To apply
   * filtering depending on your input type and quality: Choose Auto. To apply no filtering: Choose
   * Disable. To apply filtering regardless of your input type and quality: Choose Force. When you
   * do, you must also specify a value for Filter strength.
   */
  filterEnable?: FilterEnable;
  /**
   * Specify the strength of the input filter. To apply an automatic amount of filtering based the
   * compression artifacts measured in your input: We recommend that you leave Filter strength blank
   * and set Filter enable to Auto. To manually apply filtering: Enter a value from 1 to 5, where 1
   * is the least amount of filtering and 5 is the most. The value that you enter applies to the
   * strength of the Deblock or Denoise filters, or to the strength of the Advanced input filter.
   */
  filterStrength?: number;
  imageInserter?: ImageInserter;
  /**
   * Contains sets of start and end times that together specify a portion of the input to be used in
   * the outputs. If you provide only a start time, the clip will be the entire input from that
   * point to the end. If you provide only an end time, it will be the entire input up to that
   * point. When you specify more than one input clip, the transcoding service creates the job
   * outputs by stringing the clips together in the order you specify them.
   */
  inputClippings?: InputClipping[];
  /**
   * When you have a progressive segmented frame (PsF) input, use this setting to flag the input as
   * PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF
   * results in better preservation of video quality when you do deinterlacing and frame rate
   * conversion. If you don't specify, the default value is Auto. Auto is the correct setting for
   * all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing
   * so creates horizontal interlacing artifacts.
   */
  inputScanType?: InputScanType;
  /**
   * Specify the enhancement layer input video file path for Multi View outputs. The base layer
   * input is treated as the left eye and this Multi View input is treated as the right eye. Only
   * one Multi View input is currently supported. MediaConvert encodes both views into a single
   * MV-HEVC output codec. When you add MultiViewSettings to your job, you can only produce Multi
   * View outputs. Adding any other codec output to the same job is not supported.
   */
  multiViewSettings?: MultiViewSettings[];
  position?: Rectangle;
  /**
   * Use Program to select a specific program from within a multi-program transport stream. Note
   * that Quad 4K is not currently supported. Default is the first program within the transport
   * stream. If the program you specify doesn't exist, the transcoding service will use this
   * default.
   */
  programNumber?: number;
  /**
   * Set PSI control for transport stream inputs to specify which data the demux process to scans. *
   * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.
   */
  psiControl?: PsiControl;
  /**
   * Provide a list of any necessary supplemental IMPs. You need supplemental IMPs if the CPL that
   * you're using for your input is in an incomplete IMP. Specify either the supplemental IMP
   * directories with a trailing slash or the ASSETMAP.xml files. For example ["s3://bucket/ov/",
   * "s3://bucket/vf2/ASSETMAP.xml"]. You don't need to specify the IMP that contains your input
   * CPL, because the service automatically detects it.
   */
  supplementalImps?: string[];
  tamsSettings?: InputTamsSettings;
  /**
   * Use this Timecode source setting, located under the input settings, to specify how the service
   * counts input video frames. This input frame count affects only the behavior of features that
   * apply to a single input at a time, such as input clipping and synchronizing some captions
   * formats. Choose Embedded to use the timecodes in your input video. Choose Start at zero to
   * start the first frame at zero. Choose Specified start to start the first frame at the timecode
   * that you specify in the setting Start timecode. If you don't specify a value for Timecode
   * source, the service will use Embedded by defau
   */
  timecodeSource?: TimecodeSource;
  /**
   * Specify the timecode that you want the service to use for this input's initial frame. To use
   * this setting, you must set the Timecode source setting, located under the input settings, to
   * Specified start. For more information about timecodes, see
   * https://docs.aws.amazon.com/console/mediaconvert/timecode.
   */
  timecodeStart?: string;
  videoGenerator?: InputVideoGenerator;
  /** Contains an array of video overlays. */
  videoOverlays?: VideoOverlay[];
  videoSelector?: VideoSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSchema: Schema<Input> = s.object<Input>(
  {
    advancedInputFilter: s.optional(s.lazy(() => advancedInputFilterSchema)),
    advancedInputFilterSettings: s.optional(s.lazy(() => advancedInputFilterSettingsSchema)),
    audioSelectorGroups: s.optional(
      s.record(
        s.string(),
        s.lazy(() => audioSelectorGroupSchema),
      ),
    ),
    audioSelectors: s.optional(
      s.record(
        s.string(),
        s.lazy(() => audioSelectorSchema),
      ),
    ),
    captionSelectors: s.optional(
      s.record(
        s.string(),
        s.lazy(() => captionSelectorSchema),
      ),
    ),
    crop: s.optional(s.lazy(() => rectangleSchema)),
    deblockFilter: s.optional(s.lazy(() => deblockFilterSchema)),
    decryptionSettings: s.optional(s.lazy(() => inputDecryptionSettingsSchema)),
    denoiseFilter: s.optional(s.lazy(() => denoiseFilterSchema)),
    dolbyVisionMetadataXml: s.optional(s.string()),
    dynamicAudioSelectors: s.optional(
      s.record(
        s.string(),
        s.lazy(() => dynamicAudioSelectorSchema),
      ),
    ),
    fileInput: s.optional(s.string()),
    filterEnable: s.optional(s.lazy(() => filterEnableSchema)),
    filterStrength: s.optional(s.int()),
    imageInserter: s.optional(s.lazy(() => imageInserterSchema)),
    inputClippings: s.optional(s.array(s.lazy(() => inputClippingSchema))),
    inputScanType: s.optional(s.lazy(() => inputScanTypeSchema)),
    multiViewSettings: s.optional(s.array(s.lazy(() => multiViewSettingsSchema))),
    position: s.optional(s.lazy(() => rectangleSchema)),
    programNumber: s.optional(s.int()),
    psiControl: s.optional(s.lazy(() => psiControlSchema)),
    supplementalImps: s.optional(s.array(s.string())),
    tamsSettings: s.optional(s.lazy(() => inputTamsSettingsSchema)),
    timecodeSource: s.optional(s.lazy(() => timecodeSourceSchema)),
    timecodeStart: s.optional(s.string()),
    videoGenerator: s.optional(s.lazy(() => inputVideoGeneratorSchema)),
    videoOverlays: s.optional(s.array(s.lazy(() => videoOverlaySchema))),
    videoSelector: s.optional(s.lazy(() => videoSelectorSchema)),
    _keysMap: {
      advancedInputFilter: "AdvancedInputFilter",
      advancedInputFilterSettings: "AdvancedInputFilterSettings",
      audioSelectorGroups: "AudioSelectorGroups",
      audioSelectors: "AudioSelectors",
      captionSelectors: "CaptionSelectors",
      crop: "Crop",
      deblockFilter: "DeblockFilter",
      decryptionSettings: "DecryptionSettings",
      denoiseFilter: "DenoiseFilter",
      dolbyVisionMetadataXml: "DolbyVisionMetadataXml",
      dynamicAudioSelectors: "DynamicAudioSelectors",
      fileInput: "FileInput",
      filterEnable: "FilterEnable",
      filterStrength: "FilterStrength",
      imageInserter: "ImageInserter",
      inputClippings: "InputClippings",
      inputScanType: "InputScanType",
      multiViewSettings: "MultiViewSettings",
      position: "Position",
      programNumber: "ProgramNumber",
      psiControl: "PsiControl",
      supplementalImps: "SupplementalImps",
      tamsSettings: "TamsSettings",
      timecodeSource: "TimecodeSource",
      timecodeStart: "TimecodeStart",
      videoGenerator: "VideoGenerator",
      videoOverlays: "VideoOverlays",
      videoSelector: "VideoSelector",
    },
  },
  { additionalProperties: s.json() },
);
