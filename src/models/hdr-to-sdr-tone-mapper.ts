import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The
 * mode that you select represents a creative choice, with different tradeoffs in the details and
 * tones of your output. To maintain details in bright or saturated areas of your output: Choose
 * Preserve details. For some sources, your SDR output may look less bright and less saturated when
 * compared to your HDR source. MediaConvert automatically applies this mode for HLG sources,
 * regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that
 * you choose this mode when any o
 */
export const HdrToSdrToneMapper = {
  PreserveDetails: "PRESERVE_DETAILS",
  Vibrant: "VIBRANT",
} as const;
export type HdrToSdrToneMapper = (typeof HdrToSdrToneMapper)[keyof typeof HdrToSdrToneMapper] | (string & {});

export const hdrToSdrToneMapperSchema: EnumSchema<HdrToSdrToneMapper> =
  s.enumOf<HdrToSdrToneMapper>(HdrToSdrToneMapper);
