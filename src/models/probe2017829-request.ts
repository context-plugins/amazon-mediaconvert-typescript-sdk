import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { probeInputFileSchema, type ProbeInputFile } from "./probe-input-file.js";

export type Probe2017829Request = {
  /** Specify a media file to probe. */
  inputFiles?: ProbeInputFile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const probe2017829RequestSchema: Schema<Probe2017829Request> = s.object<Probe2017829Request>(
  {
    inputFiles: s.optional(s.array(s.lazy(() => probeInputFileSchema))),
    _keysMap: {
      inputFiles: "InputFiles",
    },
  },
  { additionalProperties: s.json() },
);
