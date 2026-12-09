import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentLightLevelSchema, type ContentLightLevel } from "./content-light-level.js";
import {
  masteringDisplayColorVolumeSchema,
  type MasteringDisplayColorVolume,
} from "./mastering-display-color-volume.js";

export type HdrMetadata = {
  contentLightLevel?: ContentLightLevel;
  masteringDisplayColorVolume?: MasteringDisplayColorVolume;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hdrMetadataSchema: Schema<HdrMetadata> = s.object<HdrMetadata>(
  {
    contentLightLevel: s.optional(s.lazy(() => contentLightLevelSchema)),
    masteringDisplayColorVolume: s.optional(s.lazy(() => masteringDisplayColorVolumeSchema)),
    _keysMap: {
      contentLightLevel: "ContentLightLevel",
      masteringDisplayColorVolume: "MasteringDisplayColorVolume",
    },
  },
  { additionalProperties: s.json() },
);
