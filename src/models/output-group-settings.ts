import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cmafGroupSettingsSchema, type CmafGroupSettings } from "./cmaf-group-settings.js";
import { dashIsoGroupSettingsSchema, type DashIsoGroupSettings } from "./dash-iso-group-settings.js";
import { fileGroupSettingsSchema, type FileGroupSettings } from "./file-group-settings.js";
import { hlsGroupSettingsSchema, type HlsGroupSettings } from "./hls-group-settings.js";
import { msSmoothGroupSettingsSchema, type MsSmoothGroupSettings } from "./ms-smooth-group-settings.js";
import { perFrameMetricSchema, type PerFrameMetric } from "./per-frame-metric.js";
import { typeOutputGroupSettingsSchema, type TypeOutputGroupSettings } from "./type-output-group-settings.js";

export type OutputGroupSettings = {
  cmafGroupSettings?: CmafGroupSettings;
  dashIsoGroupSettings?: DashIsoGroupSettings;
  fileGroupSettings?: FileGroupSettings;
  hlsGroupSettings?: HlsGroupSettings;
  msSmoothGroupSettings?: MsSmoothGroupSettings;
  /**
   * Optionally choose one or more per frame metric reports to generate along with your output. You
   * can use these metrics to analyze your video output according to one or more commonly used image
   * quality metrics. You can specify per frame metrics for output groups or for individual outputs.
   * When you do, MediaConvert writes a CSV (Comma-Separated Values) file to your S3 output
   * destination, named after the output name and metric type. For example: videofile_PSNR.csv Jobs
   * that generate per frame metrics will take longer to complete, depending on the resolution and
   * complexity of your output. For exampl
   */
  perFrameMetrics?: PerFrameMetric[];
  /** Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF) */
  type?: TypeOutputGroupSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputGroupSettingsSchema: Schema<OutputGroupSettings> = s.object<OutputGroupSettings>(
  {
    cmafGroupSettings: s.optional(s.lazy(() => cmafGroupSettingsSchema)),
    dashIsoGroupSettings: s.optional(s.lazy(() => dashIsoGroupSettingsSchema)),
    fileGroupSettings: s.optional(s.lazy(() => fileGroupSettingsSchema)),
    hlsGroupSettings: s.optional(s.lazy(() => hlsGroupSettingsSchema)),
    msSmoothGroupSettings: s.optional(s.lazy(() => msSmoothGroupSettingsSchema)),
    perFrameMetrics: s.optional(s.array(s.lazy(() => perFrameMetricSchema))),
    type: s.optional(s.lazy(() => typeOutputGroupSettingsSchema)),
    _keysMap: {
      cmafGroupSettings: "CmafGroupSettings",
      dashIsoGroupSettings: "DashIsoGroupSettings",
      fileGroupSettings: "FileGroupSettings",
      hlsGroupSettings: "HlsGroupSettings",
      msSmoothGroupSettings: "MsSmoothGroupSettings",
      perFrameMetrics: "PerFrameMetrics",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
