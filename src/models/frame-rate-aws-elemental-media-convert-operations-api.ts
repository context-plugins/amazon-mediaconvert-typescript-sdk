import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FrameRateAwsElementalMediaConvertOperationsApi = {
  /**
   * The denominator, or bottom number, in the fractional frame rate. For example, if your frame
   * rate is 24000 / 1001 (23.976 frames per second), then the denominator would be 1001.
   */
  denominator?: number;
  /**
   * The numerator, or top number, in the fractional frame rate. For example, if your frame rate is
   * 24000 / 1001 (23.976 frames per second), then the numerator would be 24000.
   */
  numerator?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameRateAwsElementalMediaConvertOperationsApiSchema: Schema<FrameRateAwsElementalMediaConvertOperationsApi> =
  s.object<FrameRateAwsElementalMediaConvertOperationsApi>(
    {
      denominator: s.optional(s.int()),
      numerator: s.optional(s.int()),
      _keysMap: {
        denominator: "Denominator",
        numerator: "Numerator",
      },
    },
    { additionalProperties: s.json() },
  );
