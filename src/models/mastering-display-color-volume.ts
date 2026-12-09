import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MasteringDisplayColorVolume = {
  /** Blue primary chromaticity x coordinate, in units of 0.00002. */
  bluePrimaryX?: number;
  /** Blue primary chromaticity y coordinate, in units of 0.00002. */
  bluePrimaryY?: number;
  /** Green primary chromaticity x coordinate, in units of 0.00002. */
  greenPrimaryX?: number;
  /** Green primary chromaticity y coordinate, in units of 0.00002. */
  greenPrimaryY?: number;
  /** Maximum display mastering luminance, in units of 0.0001 cd/m². */
  maxLuminance?: number;
  /** Minimum display mastering luminance, in units of 0.0001 cd/m². */
  minLuminance?: number;
  /** Red primary chromaticity x coordinate, in units of 0.00002. */
  redPrimaryX?: number;
  /** Red primary chromaticity y coordinate, in units of 0.00002. */
  redPrimaryY?: number;
  /** White point chromaticity x coordinate, in units of 0.00002. */
  whitePointX?: number;
  /** White point chromaticity y coordinate, in units of 0.00002. */
  whitePointY?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const masteringDisplayColorVolumeSchema: Schema<MasteringDisplayColorVolume> =
  s.object<MasteringDisplayColorVolume>(
    {
      bluePrimaryX: s.optional(s.int()),
      bluePrimaryY: s.optional(s.int()),
      greenPrimaryX: s.optional(s.int()),
      greenPrimaryY: s.optional(s.int()),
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
