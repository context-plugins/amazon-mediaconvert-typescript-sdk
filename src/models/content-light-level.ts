import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentLightLevel = {
  /** Maximum content light level (MaxCLL), in cd/m². */
  maxContentLightLevel?: number;
  /** Maximum frame-average light level (MaxFALL), in cd/m². */
  maxFrameAverageLightLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentLightLevelSchema: Schema<ContentLightLevel> = s.object<ContentLightLevel>(
  {
    maxContentLightLevel: s.optional(s.int()),
    maxFrameAverageLightLevel: s.optional(s.int()),
    _keysMap: {
      maxContentLightLevel: "MaxContentLightLevel",
      maxFrameAverageLightLevel: "MaxFrameAverageLightLevel",
    },
  },
  { additionalProperties: s.json() },
);
