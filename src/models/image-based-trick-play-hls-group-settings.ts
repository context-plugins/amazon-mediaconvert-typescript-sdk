import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether MediaConvert generates images for trick play. Keep the default value, None, to
 * not generate any images. Choose Thumbnail to generate tiled thumbnails. Choose Thumbnail and full
 * frame to generate tiled thumbnails and full-resolution images of single frames. Choose Advanced
 * to customize thumbnail and tile settings for a single trick play variant. Choose Variants to
 * specify multiple trick play variants, each with its own thumbnail and tile settings. MediaConvert
 * creates a child manifest for each set of images that you generate and adds corresponding entries
 * to the parent manifest.
 */
export const ImageBasedTrickPlayHlsGroupSettings = {
  None: "NONE",
  Thumbnail: "THUMBNAIL",
  ThumbnailAndFullframe: "THUMBNAIL_AND_FULLFRAME",
  Advanced: "ADVANCED",
  Variants: "VARIANTS",
} as const;
export type ImageBasedTrickPlayHlsGroupSettings =
  | (typeof ImageBasedTrickPlayHlsGroupSettings)[keyof typeof ImageBasedTrickPlayHlsGroupSettings]
  | (string & {});

export const imageBasedTrickPlayHlsGroupSettingsSchema: EnumSchema<ImageBasedTrickPlayHlsGroupSettings> =
  s.enumOf<ImageBasedTrickPlayHlsGroupSettings>(ImageBasedTrickPlayHlsGroupSettings);
