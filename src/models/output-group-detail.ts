import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputDetailSchema, type OutputDetail } from "./output-detail.js";

export type OutputGroupDetail = {
  /** Details about the output */
  outputDetails?: OutputDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputGroupDetailSchema: Schema<OutputGroupDetail> = s.object<OutputGroupDetail>(
  {
    outputDetails: s.optional(s.array(s.lazy(() => outputDetailSchema))),
    _keysMap: {
      outputDetails: "OutputDetails",
    },
  },
  { additionalProperties: s.json() },
);
