import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarningGroup = {
  /**
   * Warning code that identifies a specific warning in the job. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html
   */
  code: number;
  /** The number of times this warning occurred in the job. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warningGroupSchema: Schema<WarningGroup> = s.object<WarningGroup>(
  {
    code: s.int(),
    count: s.int(),
    _keysMap: {
      code: "Code",
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);
