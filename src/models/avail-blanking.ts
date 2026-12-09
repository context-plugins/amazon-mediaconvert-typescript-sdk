import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailBlanking = {
  /**
   * Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.
   */
  availBlankingImage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availBlankingSchema: Schema<AvailBlanking> = s.object<AvailBlanking>(
  {
    availBlankingImage: s.optional(s.string()),
    _keysMap: {
      availBlankingImage: "AvailBlankingImage",
    },
  },
  { additionalProperties: s.json() },
);
