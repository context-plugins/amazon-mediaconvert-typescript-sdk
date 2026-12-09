import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DvbSubSourceSettings = {
  /**
   * When using DVB-Sub with Burn-in, use this PID for the source content. Unused for DVB-Sub
   * passthrough. All DVB-Sub content is passed through, regardless of selectors.
   */
  pid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbSubSourceSettingsSchema: Schema<DvbSubSourceSettings> = s.object<DvbSubSourceSettings>(
  {
    pid: s.optional(s.int()),
    _keysMap: {
      pid: "Pid",
    },
  },
  { additionalProperties: s.json() },
);
