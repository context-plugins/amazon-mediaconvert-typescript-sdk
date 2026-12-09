import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the output manifest should use floating point values for segment duration. */
export const ManifestDurationFormat = {
  FloatingPoint: "FLOATING_POINT",
  Integer: "INTEGER",
} as const;
export type ManifestDurationFormat =
  | (typeof ManifestDurationFormat)[keyof typeof ManifestDurationFormat]
  | (string & {});

export const manifestDurationFormatSchema: EnumSchema<ManifestDurationFormat> =
  s.enumOf<ManifestDurationFormat>(ManifestDurationFormat);
