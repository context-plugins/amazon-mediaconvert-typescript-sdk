import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiViewInput = {
  /** Specify the input file S3, HTTP, or HTTPS URL for your right eye view video. */
  fileInput?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiViewInputSchema: Schema<MultiViewInput> = s.object<MultiViewInput>(
  {
    fileInput: s.optional(s.string()),
    _keysMap: {
      fileInput: "FileInput",
    },
  },
  { additionalProperties: s.json() },
);
