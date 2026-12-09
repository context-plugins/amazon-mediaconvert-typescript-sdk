import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the video selector type for your HLS input. Use to specify which video rendition
 * MediaConvert uses from your HLS input. To have MediaConvert automatically use the highest bitrate
 * rendition from your HLS input: Keep the default value, Auto. To manually specify a rendition:
 * Choose Stream. Then enter the unique stream number in the Streams array, starting at 1,
 * corresponding to the stream order in the manifest.
 */
export const SelectorTypeVideoSelector = {
  Auto: "AUTO",
  Stream: "STREAM",
} as const;
export type SelectorTypeVideoSelector =
  | (typeof SelectorTypeVideoSelector)[keyof typeof SelectorTypeVideoSelector]
  | (string & {});

export const selectorTypeVideoSelectorSchema: EnumSchema<SelectorTypeVideoSelector> =
  s.enumOf<SelectorTypeVideoSelector>(SelectorTypeVideoSelector);
