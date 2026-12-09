import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automatedAbrRuleSchema, type AutomatedAbrRule } from "./automated-abr-rule.js";

export type AutomatedAbrSettings = {
  /**
   * Specify the maximum average bitrate for MediaConvert to use in your automated ABR stack. If you
   * don't specify a value, MediaConvert uses 8,000,000 (8 mb/s) by default. The average bitrate of
   * your highest-quality rendition will be equal to or below this value, depending on the quality,
   * complexity, and resolution of your content. Note that the instantaneous maximum bitrate may
   * vary above the value that you specify.
   */
  maxAbrBitrate?: number;
  /**
   * Optional. Specify the QVBR quality level to use for all renditions in your automated ABR stack.
   * To have MediaConvert automatically determine the quality level: Leave blank. To manually
   * specify a quality level: Enter a value from 1 to 10. MediaConvert will use a quality level up
   * to the value that you specify, depending on your source. For more information about QVBR
   * quality levels, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/qvbr-guidelines.html
   */
  maxQualityLevel?: number;
  /**
   * Optional. The maximum number of renditions that MediaConvert will create in your automated ABR
   * stack. The number of renditions is determined automatically, based on analysis of each job, but
   * will never exceed this limit. When you set this to Auto in the console, which is equivalent to
   * excluding it from your JSON job specification, MediaConvert defaults to a limit of 15.
   */
  maxRenditions?: number;
  /**
   * Specify the minimum average bitrate for MediaConvert to use in your automated ABR stack. If you
   * don't specify a value, MediaConvert uses 600,000 (600 kb/s) by default. The average bitrate of
   * your lowest-quality rendition will be near this value. Note that the instantaneous minimum
   * bitrate may vary below the value that you specify.
   */
  minAbrBitrate?: number;
  /**
   * Optional. Use Automated ABR rules to specify restrictions for the rendition sizes MediaConvert
   * will create in your ABR stack. You can use these rules if your ABR workflow has specific
   * rendition size requirements, but you still want MediaConvert to optimize for video quality and
   * overall file size.
   */
  rules?: AutomatedAbrRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedAbrSettingsSchema: Schema<AutomatedAbrSettings> = s.object<AutomatedAbrSettings>(
  {
    maxAbrBitrate: s.optional(s.int()),
    maxQualityLevel: s.optional(s.float64()),
    maxRenditions: s.optional(s.int()),
    minAbrBitrate: s.optional(s.int()),
    rules: s.optional(s.array(s.lazy(() => automatedAbrRuleSchema))),
    _keysMap: {
      maxAbrBitrate: "MaxAbrBitrate",
      maxQualityLevel: "MaxQualityLevel",
      maxRenditions: "MaxRenditions",
      minAbrBitrate: "MinAbrBitrate",
      rules: "Rules",
    },
  },
  { additionalProperties: s.json() },
);
