import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DvbTdtSettings = {
  /** The number of milliseconds between instances of this table in the output transport stream. */
  tdtInterval?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbTdtSettingsSchema: Schema<DvbTdtSettings> = s.object<DvbTdtSettings>(
  {
    tdtInterval: s.optional(s.int()),
    _keysMap: {
      tdtInterval: "TdtInterval",
    },
  },
  { additionalProperties: s.json() },
);
