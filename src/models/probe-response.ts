import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { probeResultSchema, type ProbeResult } from "./probe-result.js";

export type ProbeResponse = {
  /** Probe results for your media file. */
  probeResults?: ProbeResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const probeResponseSchema: Schema<ProbeResponse> = s.object<ProbeResponse>(
  {
    probeResults: s.optional(s.array(s.lazy(() => probeResultSchema))),
    _keysMap: {
      probeResults: "ProbeResults",
    },
  },
  { additionalProperties: s.json() },
);
