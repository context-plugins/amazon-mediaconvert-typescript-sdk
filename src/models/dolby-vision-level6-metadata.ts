import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DolbyVisionLevel6Metadata = {
  /**
   * Maximum Content Light Level. Static HDR metadata that corresponds to the brightest pixel in the
   * entire stream. Measured in nits.
   */
  maxCll?: number;
  /**
   * Maximum Frame-Average Light Level. Static HDR metadata that corresponds to the highest
   * frame-average brightness in the entire stream. Measured in nits.
   */
  maxFall?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dolbyVisionLevel6MetadataSchema: Schema<DolbyVisionLevel6Metadata> =
  s.object<DolbyVisionLevel6Metadata>(
    {
      maxCll: s.optional(s.int()),
      maxFall: s.optional(s.int()),
      _keysMap: {
        maxCll: "MaxCll",
        maxFall: "MaxFall",
      },
    },
    { additionalProperties: s.json() },
  );
