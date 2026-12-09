import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the source of the captions for this caption description. Choose Captions input source
 * (INPUT_CAPTION_SELECTOR) to use a caption selector from your input. Choose Smart subtitling
 * (SMART_SUBTITLE) to have MediaConvert and Elemental Inference generate subtitles automatically
 * from an audio source that you specify.
 */
export const Source = {
  InputCaptionSelector: "INPUT_CAPTION_SELECTOR",
  SmartSubtitle: "SMART_SUBTITLE",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
