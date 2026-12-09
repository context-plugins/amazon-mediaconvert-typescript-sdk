import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Metadata = {
  /** The entity tag (ETag) of the file. */
  eTag?: string;
  /** The size of the media file, in bytes. */
  fileSize?: number;
  /** The last modification timestamp of the media file, in Unix time. */
  lastModified?: Date;
  /** The MIME type of the media file. */
  mimeType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataSchema: Schema<Metadata> = s.object<Metadata>(
  {
    eTag: s.optional(s.string()),
    fileSize: s.optional(s.int()),
    lastModified: s.optional(s.dateTime()),
    mimeType: s.optional(s.string()),
    _keysMap: {
      eTag: "ETag",
      fileSize: "FileSize",
      lastModified: "LastModified",
      mimeType: "MimeType",
    },
  },
  { additionalProperties: s.json() },
);
