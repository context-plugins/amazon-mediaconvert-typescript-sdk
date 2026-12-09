import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clipLimitsSchema, type ClipLimits } from "./clip-limits.js";
import { colorSpaceConversionSchema, type ColorSpaceConversion } from "./color-space-conversion.js";
import { hdrToSdrToneMapperSchema, type HdrToSdrToneMapper } from "./hdr-to-sdr-tone-mapper.js";
import { hdr10MetadataSchema, type Hdr10Metadata } from "./hdr10-metadata.js";
import { sampleRangeConversionSchema, type SampleRangeConversion } from "./sample-range-conversion.js";

export type ColorCorrector = {
  /** Brightness level. */
  brightness?: number;
  clipLimits?: ClipLimits;
  /**
   * Specify the color space you want for this output. The service supports conversion between HDR
   * formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion
   * doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears
   * the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the
   * outcome of manually regrading from HDR to SDR. When you specify an output color space,
   * MediaConvert uses the following color space metadata, which includes color primaries, transfer
   * characteristics, and matrix coefficients: * H
   */
  colorSpaceConversion?: ColorSpaceConversion;
  /** Contrast level. */
  contrast?: number;
  hdr10Metadata?: Hdr10Metadata;
  /**
   * Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The
   * mode that you select represents a creative choice, with different tradeoffs in the details and
   * tones of your output. To maintain details in bright or saturated areas of your output: Choose
   * Preserve details. For some sources, your SDR output may look less bright and less saturated
   * when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources,
   * regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that
   * you choose this mode when any o
   */
  hdrToSdrToneMapper?: HdrToSdrToneMapper;
  /** Hue in degrees. */
  hue?: number;
  /**
   * Specify the maximum mastering display luminance. Enter an integer from 0 to 2147483647, in
   * units of 0.0001 nits. For example, enter 10000000 for 1000 nits.
   */
  maxLuminance?: number;
  /**
   * Specify how MediaConvert limits the color sample range for this output. To create a limited
   * range output from a full range input: Choose Limited range squeeze. For full range inputs,
   * MediaConvert performs a linear offset to color samples equally across all pixels and frames.
   * Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to
   * 16 through 235. Note: For limited range inputs, values for color samples are passed through to
   * your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your
   * input that are out of range or out of
   */
  sampleRangeConversion?: SampleRangeConversion;
  /** Saturation level. */
  saturation?: number;
  /**
   * Specify the reference white level, in nits, for all of your SDR inputs. Use to correct
   * brightness levels within HDR10 outputs. The following color metadata must be present in your
   * SDR input: color primaries, transfer characteristics, and matrix coefficients. If your SDR
   * input has missing color metadata, or if you want to correct input color metadata, manually
   * specify a color space in the input video selector. For 1,000 nit peak brightness displays, we
   * recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave
   * blank to use the default value of 100, or specify an
   */
  sdrReferenceWhiteLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorCorrectorSchema: Schema<ColorCorrector> = s.object<ColorCorrector>(
  {
    brightness: s.optional(s.int()),
    clipLimits: s.optional(s.lazy(() => clipLimitsSchema)),
    colorSpaceConversion: s.optional(s.lazy(() => colorSpaceConversionSchema)),
    contrast: s.optional(s.int()),
    hdr10Metadata: s.optional(s.lazy(() => hdr10MetadataSchema)),
    hdrToSdrToneMapper: s.optional(s.lazy(() => hdrToSdrToneMapperSchema)),
    hue: s.optional(s.int()),
    maxLuminance: s.optional(s.int()),
    sampleRangeConversion: s.optional(s.lazy(() => sampleRangeConversionSchema)),
    saturation: s.optional(s.int()),
    sdrReferenceWhiteLevel: s.optional(s.int()),
    _keysMap: {
      brightness: "Brightness",
      clipLimits: "ClipLimits",
      colorSpaceConversion: "ColorSpaceConversion",
      contrast: "Contrast",
      hdr10Metadata: "Hdr10Metadata",
      hdrToSdrToneMapper: "HdrToSdrToneMapper",
      hue: "Hue",
      maxLuminance: "MaxLuminance",
      sampleRangeConversion: "SampleRangeConversion",
      saturation: "Saturation",
      sdrReferenceWhiteLevel: "SdrReferenceWhiteLevel",
    },
  },
  { additionalProperties: s.json() },
);
