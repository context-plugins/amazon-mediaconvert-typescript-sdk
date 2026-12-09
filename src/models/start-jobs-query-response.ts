import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartJobsQueryResponse = {
  /** The ID of the jobs query. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startJobsQueryResponseSchema: Schema<StartJobsQueryResponse> = s.object<StartJobsQueryResponse>(
  {
    id: s.optional(s.string()),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
