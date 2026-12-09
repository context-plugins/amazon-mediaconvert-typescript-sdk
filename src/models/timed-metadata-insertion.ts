import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { id3InsertionSchema, type Id3Insertion } from "./id3-insertion.js";

export type TimedMetadataInsertion = {
  /** Id3Insertions contains the array of Id3Insertion instances. */
  id3Insertions?: Id3Insertion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timedMetadataInsertionSchema: Schema<TimedMetadataInsertion> = s.object<TimedMetadataInsertion>(
  {
    id3Insertions: s.optional(s.array(s.lazy(() => id3InsertionSchema))),
    _keysMap: {
      id3Insertions: "Id3Insertions",
    },
  },
  { additionalProperties: s.json() },
);
