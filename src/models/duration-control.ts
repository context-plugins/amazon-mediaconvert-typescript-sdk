import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DurationControl = {
  /** Required. Denominator of the maximum allowed compression ratio. */
  integerDurationMaximumCompressionDenominator?: number;
  /**
   * Required. Numerator of the maximum allowed compression ratio, defined as overrun divided by
   * target duration. For example, numerator 5 with denominator 100 means max 5% compression. Set to
   * 0 to disable compression entirely (only trim or pad will be used).
   */
  integerDurationMaximumCompressionNumerator?: number;
  /**
   * Maximum number of fractional milliseconds past an integer second that qualify for the trim path
   * (frame dropping). Default is 0 (trimming disabled).
   */
  integerDurationTrimThresholdMilliseconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const durationControlSchema: Schema<DurationControl> = s.object<DurationControl>(
  {
    integerDurationMaximumCompressionDenominator: s.optional(s.int()),
    integerDurationMaximumCompressionNumerator: s.optional(s.int()),
    integerDurationTrimThresholdMilliseconds: s.optional(s.int()),
    _keysMap: {
      integerDurationMaximumCompressionDenominator: "IntegerDurationMaximumCompressionDenominator",
      integerDurationMaximumCompressionNumerator: "IntegerDurationMaximumCompressionNumerator",
      integerDurationTrimThresholdMilliseconds: "IntegerDurationTrimThresholdMilliseconds",
    },
  },
  { additionalProperties: s.json() },
);
