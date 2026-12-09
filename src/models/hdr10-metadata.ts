import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Hdr10Metadata = {
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  bluePrimaryX?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  bluePrimaryY?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  greenPrimaryX?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  greenPrimaryY?: number;
  /**
   * Maximum light level among all samples in the coded video sequence, in units of candelas per
   * square meter. This setting doesn't have a default value; you must specify a value that is
   * suitable for the content.
   */
  maxContentLightLevel?: number;
  /**
   * Maximum average light level of any frame in the coded video sequence, in units of candelas per
   * square meter. This setting doesn't have a default value; you must specify a value that is
   * suitable for the content.
   */
  maxFrameAverageLightLevel?: number;
  /**
   * Nominal maximum mastering display luminance in units of of 0.0001 candelas per square meter.
   */
  maxLuminance?: number;
  /** Nominal minimum mastering display luminance in units of of 0.0001 candelas per square meter */
  minLuminance?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  redPrimaryX?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  redPrimaryY?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  whitePointX?: number;
  /**
   * HDR Master Display Information must be provided by a color grader, using color grading tools.
   * Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that
   * this setting is not for color correction.
   */
  whitePointY?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hdr10MetadataSchema: Schema<Hdr10Metadata> = s.object<Hdr10Metadata>(
  {
    bluePrimaryX: s.optional(s.int()),
    bluePrimaryY: s.optional(s.int()),
    greenPrimaryX: s.optional(s.int()),
    greenPrimaryY: s.optional(s.int()),
    maxContentLightLevel: s.optional(s.int()),
    maxFrameAverageLightLevel: s.optional(s.int()),
    maxLuminance: s.optional(s.int()),
    minLuminance: s.optional(s.int()),
    redPrimaryX: s.optional(s.int()),
    redPrimaryY: s.optional(s.int()),
    whitePointX: s.optional(s.int()),
    whitePointY: s.optional(s.int()),
    _keysMap: {
      bluePrimaryX: "BluePrimaryX",
      bluePrimaryY: "BluePrimaryY",
      greenPrimaryX: "GreenPrimaryX",
      greenPrimaryY: "GreenPrimaryY",
      maxContentLightLevel: "MaxContentLightLevel",
      maxFrameAverageLightLevel: "MaxFrameAverageLightLevel",
      maxLuminance: "MaxLuminance",
      minLuminance: "MinLuminance",
      redPrimaryX: "RedPrimaryX",
      redPrimaryY: "RedPrimaryY",
      whitePointX: "WhitePointX",
      whitePointY: "WhitePointY",
    },
  },
  { additionalProperties: s.json() },
);
