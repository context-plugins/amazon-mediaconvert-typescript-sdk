import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aspectRatioSchema, type AspectRatio } from "./aspect-ratio.js";
import { codecMetadataSchema, type CodecMetadata } from "./codec-metadata.js";
import { colorPrimariesSchema, type ColorPrimaries } from "./color-primaries.js";
import {
  frameRateAwsElementalMediaConvertOperationsApiSchema,
  type FrameRateAwsElementalMediaConvertOperationsApi,
} from "./frame-rate-aws-elemental-media-convert-operations-api.js";
import { hdrMetadataSchema, type HdrMetadata } from "./hdr-metadata.js";
import { matrixCoefficientsSchema, type MatrixCoefficients } from "./matrix-coefficients.js";
import { transferCharacteristicsSchema, type TransferCharacteristics } from "./transfer-characteristics.js";

export type VideoProperties = {
  /**
   * The number of bits used per color component such as 8, 10, or 12 bits. Standard range (SDR)
   * video typically uses 8-bit, while 10-bit is common for high dynamic range (HDR).
   */
  bitDepth?: number;
  /** The bit rate of the video track, in bits per second. */
  bitRate?: number;
  codecMetadata?: CodecMetadata;
  /**
   * The color space primaries of the video track, defining the red, green, and blue color
   * coordinates used for the video. This information helps ensure accurate color reproduction
   * during playback and transcoding.
   */
  colorPrimaries?: ColorPrimaries;
  displayAspectRatio?: AspectRatio;
  frameRate?: FrameRateAwsElementalMediaConvertOperationsApi;
  hdrMetadata?: HdrMetadata;
  /** The height of the video track, in pixels. */
  height?: number;
  /**
   * The color space matrix coefficients of the video track, defining how RGB color values are
   * converted to and from YUV color space. This affects color accuracy during encoding and decoding
   * processes.
   */
  matrixCoefficients?: MatrixCoefficients;
  /**
   * The clockwise rotation angle of the video track, in degrees, as derived from container-level
   * metadata (e.g. the MP4 tkhd transformation matrix or the Matroska ProjectionPoseRoll element).
   * Common values are 90, 180, and 270. This field is null when no rotation metadata is present or
   * when the rotation is 0 degrees. For MP4, non-standard transformation matrices also yield null.
   */
  rotation?: number;
  sampleAspectRatio?: AspectRatio;
  /**
   * The color space transfer characteristics of the video track, defining the relationship between
   * linear light values and the encoded signal values. This affects brightness and contrast
   * reproduction.
   */
  transferCharacteristics?: TransferCharacteristics;
  /** The width of the video track, in pixels. */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoPropertiesSchema: Schema<VideoProperties> = s.object<VideoProperties>(
  {
    bitDepth: s.optional(s.int()),
    bitRate: s.optional(s.int()),
    codecMetadata: s.optional(s.lazy(() => codecMetadataSchema)),
    colorPrimaries: s.optional(s.lazy(() => colorPrimariesSchema)),
    displayAspectRatio: s.optional(s.lazy(() => aspectRatioSchema)),
    frameRate: s.optional(s.lazy(() => frameRateAwsElementalMediaConvertOperationsApiSchema)),
    hdrMetadata: s.optional(s.lazy(() => hdrMetadataSchema)),
    height: s.optional(s.int()),
    matrixCoefficients: s.optional(s.lazy(() => matrixCoefficientsSchema)),
    rotation: s.optional(s.int()),
    sampleAspectRatio: s.optional(s.lazy(() => aspectRatioSchema)),
    transferCharacteristics: s.optional(s.lazy(() => transferCharacteristicsSchema)),
    width: s.optional(s.int()),
    _keysMap: {
      bitDepth: "BitDepth",
      bitRate: "BitRate",
      codecMetadata: "CodecMetadata",
      colorPrimaries: "ColorPrimaries",
      displayAspectRatio: "DisplayAspectRatio",
      frameRate: "FrameRate",
      hdrMetadata: "HdrMetadata",
      height: "Height",
      matrixCoefficients: "MatrixCoefficients",
      rotation: "Rotation",
      sampleAspectRatio: "SampleAspectRatio",
      transferCharacteristics: "TransferCharacteristics",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
