import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiViewInputSchema, type MultiViewInput } from "./multi-view-input.js";

export type MultiViewSettings = {
  input?: MultiViewInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiViewSettingsSchema: Schema<MultiViewSettings> = s.object<MultiViewSettings>(
  {
    input: s.optional(s.lazy(() => multiViewInputSchema)),
    _keysMap: {
      input: "Input",
    },
  },
  { additionalProperties: s.json() },
);
