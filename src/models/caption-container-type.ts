import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting only in DASH output groups that include sidecar TTML, IMSC or WEBVTT captions.
 * You specify sidecar captions in a separate output from your audio and video. Choose Raw for
 * captions in a single XML file in a raw container. Choose Fragmented MPEG-4 for captions in XML
 * format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from
 * your video and audio fragmented MP4 files.
 */
export const CaptionContainerType = {
  Raw: "RAW",
  FragmentedMp4: "FRAGMENTED_MP4",
} as const;
export type CaptionContainerType =
  | (typeof CaptionContainerType)[keyof typeof CaptionContainerType]
  | (string & {});

export const captionContainerTypeSchema: EnumSchema<CaptionContainerType> =
  s.enumOf<CaptionContainerType>(CaptionContainerType);
