import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type H265QvbrSettings = {
  /**
   * Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ.
   * For Max average bitrate values suited to the complexity of your input video, the service limits
   * the average bitrate of the video part of this output to the value that you choose. That is, the
   * total size of the video element is less than or equal to the value you set multiplied by the
   * number of seconds of encoded output.
   */
  maxAverageBitrate?: number;
  /**
   * Use this setting only when you set Rate control mode to QVBR. Specify the target quality level
   * for this output. MediaConvert determines the right number of bits to use for each part of the
   * video to maintain the video quality that you specify. When you keep the default value, AUTO,
   * MediaConvert picks a quality level for you, based on characteristics of your input video. If
   * you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers
   * for greater quality. Level 10 results in nearly lossless compression. The quality level for
   * most broadcast-quality transcodes is be
   */
  qvbrQualityLevel?: number;
  /**
   * Optional. Specify a value here to set the QVBR quality to a level that is between whole
   * numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7
   * and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the
   * nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set
   * qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.
   */
  qvbrQualityLevelFineTune?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const h265QvbrSettingsSchema: Schema<H265QvbrSettings> = s.object<H265QvbrSettings>(
  {
    maxAverageBitrate: s.optional(s.int()),
    qvbrQualityLevel: s.optional(s.int()),
    qvbrQualityLevelFineTune: s.optional(s.float64()),
    _keysMap: {
      maxAverageBitrate: "MaxAverageBitrate",
      qvbrQualityLevel: "QvbrQualityLevel",
      qvbrQualityLevelFineTune: "QvbrQualityLevelFineTune",
    },
  },
  { additionalProperties: s.json() },
);
