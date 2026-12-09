import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Id3Insertion = {
  /** Use ID3 tag to provide a fully formed ID3 tag in base64-encode format. */
  id3?: string;
  /** Provide a Timecode in HH:MM:SS:FF or HH:MM:SS;FF format. */
  timecode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const id3InsertionSchema: Schema<Id3Insertion> = s.object<Id3Insertion>(
  {
    id3: s.optional(s.string()),
    timecode: s.optional(s.string()),
    _keysMap: {
      id3: "Id3",
      timecode: "Timecode",
    },
  },
  { additionalProperties: s.json() },
);
