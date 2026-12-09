import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aspectRatioSchema, type AspectRatio } from "./aspect-ratio.js";
import { colorPrimariesSchema, type ColorPrimaries } from "./color-primaries.js";
import { contentLightLevelSchema, type ContentLightLevel } from "./content-light-level.js";
import { dolbyVisionMetadataSchema, type DolbyVisionMetadata } from "./dolby-vision-metadata.js";
import {
  frameRateAwsElementalMediaConvertOperationsApiSchema,
  type FrameRateAwsElementalMediaConvertOperationsApi,
} from "./frame-rate-aws-elemental-media-convert-operations-api.js";
import { hdr10PlusPresenceSchema, type Hdr10PlusPresence } from "./hdr10-plus-presence.js";
import { matrixCoefficientsSchema, type MatrixCoefficients } from "./matrix-coefficients.js";
import { transferCharacteristicsSchema, type TransferCharacteristics } from "./transfer-characteristics.js";

export type CodecMetadata = {
  /**
   * The number of bits used per color component in the video essence such as 8, 10, or 12 bits.
   * Standard range (SDR) video typically uses 8-bit, while 10-bit is common for high dynamic range
   * (HDR).
   */
  bitDepth?: number;
  /**
   * The chroma subsampling format used in the video encoding, such as "4:2:0" or "4:4:4". This
   * describes how color information is sampled relative to brightness information. Different
   * subsampling ratios affect video quality and file size, with "4:4:4" providing the highest color
   * fidelity and "4:2:0" being most common for standard video.
   */
  chromaSubsampling?: string;
  codedFrameRate?: FrameRateAwsElementalMediaConvertOperationsApi;
  /**
   * The color space primaries of the video track, defining the red, green, and blue color
   * coordinates used for the video. This information helps ensure accurate color reproduction
   * during playback and transcoding.
   */
  colorPrimaries?: ColorPrimaries;
  contentLightLevel?: ContentLightLevel;
  displayAspectRatio?: AspectRatio;
  dolbyVision?: DolbyVisionMetadata;
  /**
   * The field order of interlaced video, which indicates whether the top or bottom field is
   * displayed first. Use this to select the correct deinterlacing behavior. One of "TopFieldFirst"
   * or "BottomFieldFirst". This field is present only for interlaced video; it is omitted for
   * progressive video and when the field order is not indicated by the source.
   */
  fieldOrder?: string;
  /**
   * Indicates that HDR10+ (SMPTE ST 2094-40) dynamic metadata was detected in the HEVC bitstream.
   * Present only when detected.
   */
  hdr10PlusPresence?: Hdr10PlusPresence;
  /**
   * The height in pixels as coded by the codec. This represents the actual encoded video height as
   * specified in the video stream headers.
   */
  height?: number;
  /**
   * The codec level or tier that specifies the maximum processing requirements and capabilities.
   * Levels define constraints such as maximum bit rate, frame rate, and resolution.
   */
  level?: string;
  /**
   * The color space matrix coefficients of the video track, defining how RGB color values are
   * converted to and from YUV color space. This affects color accuracy during encoding and decoding
   * processes.
   */
  matrixCoefficients?: MatrixCoefficients;
  /**
   * The codec profile used to encode the video. Profiles define specific feature sets and
   * capabilities within a codec standard. For example, H.264 profiles include Baseline, Main, and
   * High, each supporting different encoding features and complexity levels.
   */
  profile?: string;
  /**
   * The clockwise rotation angle of the video, in degrees, as specified in the codec bitstream via
   * a Display Orientation SEI message (payload type 47 for both H.264 and H.265). This field is
   * null when the video essence does not contain a Display Orientation SEI message or when the
   * rotation is 0 degrees.
   */
  rotation?: number;
  sampleAspectRatio?: AspectRatio;
  /**
   * The scanning method specified in the video essence, indicating whether the video uses
   * progressive or interlaced scanning.
   */
  scanType?: string;
  /**
   * The color space transfer characteristics of the video track, defining the relationship between
   * linear light values and the encoded signal values. This affects brightness and contrast
   * reproduction.
   */
  transferCharacteristics?: TransferCharacteristics;
  /**
   * The width in pixels as coded by the codec. This represents the actual encoded video width as
   * specified in the video stream headers.
   */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codecMetadataSchema: Schema<CodecMetadata> = s.object<CodecMetadata>(
  {
    bitDepth: s.optional(s.int()),
    chromaSubsampling: s.optional(s.string()),
    codedFrameRate: s.optional(s.lazy(() => frameRateAwsElementalMediaConvertOperationsApiSchema)),
    colorPrimaries: s.optional(s.lazy(() => colorPrimariesSchema)),
    contentLightLevel: s.optional(s.lazy(() => contentLightLevelSchema)),
    displayAspectRatio: s.optional(s.lazy(() => aspectRatioSchema)),
    dolbyVision: s.optional(s.lazy(() => dolbyVisionMetadataSchema)),
    fieldOrder: s.optional(s.string()),
    hdr10PlusPresence: s.optional(s.lazy(() => hdr10PlusPresenceSchema)),
    height: s.optional(s.int()),
    level: s.optional(s.string()),
    matrixCoefficients: s.optional(s.lazy(() => matrixCoefficientsSchema)),
    profile: s.optional(s.string()),
    rotation: s.optional(s.int()),
    sampleAspectRatio: s.optional(s.lazy(() => aspectRatioSchema)),
    scanType: s.optional(s.string()),
    transferCharacteristics: s.optional(s.lazy(() => transferCharacteristicsSchema)),
    width: s.optional(s.int()),
    _keysMap: {
      bitDepth: "BitDepth",
      chromaSubsampling: "ChromaSubsampling",
      codedFrameRate: "CodedFrameRate",
      colorPrimaries: "ColorPrimaries",
      contentLightLevel: "ContentLightLevel",
      displayAspectRatio: "DisplayAspectRatio",
      dolbyVision: "DolbyVision",
      fieldOrder: "FieldOrder",
      hdr10PlusPresence: "Hdr10PlusPresence",
      height: "Height",
      level: "Level",
      matrixCoefficients: "MatrixCoefficients",
      profile: "Profile",
      rotation: "Rotation",
      sampleAspectRatio: "SampleAspectRatio",
      scanType: "ScanType",
      transferCharacteristics: "TransferCharacteristics",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
