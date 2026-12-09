import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { qualityTuningLevelSchema, type QualityTuningLevel } from "./quality-tuning-level.js";

export type AvcIntraUhdSettings = {
  /**
   * Optional. Use Quality tuning level to choose how many transcoding passes MediaConvert does with
   * your video. When you choose Multi-pass, your video quality is better and your output bitrate is
   * more accurate. That is, the actual bitrate of your output is closer to the target bitrate
   * defined in the specification. When you choose Single-pass, your encoding time is faster. The
   * default behavior is Single-pass.
   */
  qualityTuningLevel?: QualityTuningLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const avcIntraUhdSettingsSchema: Schema<AvcIntraUhdSettings> = s.object<AvcIntraUhdSettings>(
  {
    qualityTuningLevel: s.optional(s.lazy(() => qualityTuningLevelSchema)),
    _keysMap: {
      qualityTuningLevel: "QualityTuningLevel",
    },
  },
  { additionalProperties: s.json() },
);
