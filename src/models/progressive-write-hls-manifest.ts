import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether MediaConvert generates HLS manifests while your job is running or when your job
 * is complete. To generate HLS manifests while your job is running: Choose Enabled. Use if you want
 * to play back your content as soon as it's available. MediaConvert writes the parent and child
 * manifests after the first three media segments are written to your destination S3 bucket. It then
 * writes new updated manifests after each additional segment is written. The parent manifest
 * includes the latest BANDWIDTH and AVERAGE-BANDWIDTH attributes, and child manifests include the
 * latest available media segm
 */
export const ProgressiveWriteHlsManifest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ProgressiveWriteHlsManifest =
  | (typeof ProgressiveWriteHlsManifest)[keyof typeof ProgressiveWriteHlsManifest]
  | (string & {});

export const progressiveWriteHlsManifestSchema: EnumSchema<ProgressiveWriteHlsManifest> =
  s.enumOf<ProgressiveWriteHlsManifest>(ProgressiveWriteHlsManifest);
