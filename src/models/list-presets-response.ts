import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { presetSchema, type Preset } from "./preset.js";

export type ListPresetsResponse = {
  /** Use this string to request the next batch of presets. */
  nextToken?: string;
  /** List of presets */
  presets?: Preset[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPresetsResponseSchema: Schema<ListPresetsResponse> = s.object<ListPresetsResponse>(
  {
    nextToken: s.optional(s.string()),
    presets: s.optional(s.array(s.lazy(() => presetSchema))),
    _keysMap: {
      nextToken: "NextToken",
      presets: "Presets",
    },
  },
  { additionalProperties: s.json() },
);
