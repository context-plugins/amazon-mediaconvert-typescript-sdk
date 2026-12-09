import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProbeInputFile = {
  /** Specify the S3, HTTP, or HTTPS URL for your media file. */
  fileUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const probeInputFileSchema: Schema<ProbeInputFile> = s.object<ProbeInputFile>(
  {
    fileUrl: s.optional(s.string()),
    _keysMap: {
      fileUrl: "FileUrl",
    },
  },
  { additionalProperties: s.json() },
);
