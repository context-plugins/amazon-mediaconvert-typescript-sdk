import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalCadenceSchema, type IntervalCadence } from "./interval-cadence.js";

export type DashIsoImageBasedTrickPlaySettings = {
  /**
   * The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME,
   * MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence).
   * If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you
   * specify in thumbnailInterval. If set to FOLLOW_SEGMENTATION, MediaConvert generates thumbnail
   * playlist entries that align exactly with video segment boundaries. FOLLOW_SEGMENTATION requires
   * 1x1 tiling.
   */
  intervalCadence?: IntervalCadence;
  /**
   * Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect
   * ratio with thumbnail width. If following the aspect ratio would lead to a total tile height
   * greater than 4096, then the job will be rejected. Must be divisible by 2.
   */
  thumbnailHeight?: number;
  /**
   * Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval
   * you enter doesn't align with the output frame rate, MediaConvert automatically rounds the
   * interval to align with the output frame rate. For example, if the output frame rate is 29.97
   * frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate
   * thumbnails.
   */
  thumbnailInterval?: number;
  /**
   * Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by
   * 8.
   */
  thumbnailWidth?: number;
  /** Number of thumbnails in each column of a tile image. Set a value between 1 and 2048. */
  tileHeight?: number;
  /** Number of thumbnails in each row of a tile image. Set a value between 1 and 512. */
  tileWidth?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashIsoImageBasedTrickPlaySettingsSchema: Schema<DashIsoImageBasedTrickPlaySettings> =
  s.object<DashIsoImageBasedTrickPlaySettings>(
    {
      intervalCadence: s.optional(s.lazy(() => intervalCadenceSchema)),
      thumbnailHeight: s.optional(s.int()),
      thumbnailInterval: s.optional(s.float64()),
      thumbnailWidth: s.optional(s.int()),
      tileHeight: s.optional(s.int()),
      tileWidth: s.optional(s.int()),
      _keysMap: {
        intervalCadence: "IntervalCadence",
        thumbnailHeight: "ThumbnailHeight",
        thumbnailInterval: "ThumbnailInterval",
        thumbnailWidth: "ThumbnailWidth",
        tileHeight: "TileHeight",
        tileWidth: "TileWidth",
      },
    },
    { additionalProperties: s.json() },
  );
