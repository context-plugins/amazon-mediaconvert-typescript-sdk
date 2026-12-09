import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose how MediaConvert handles start and end times for input clipping with video passthrough.
 * Your input video codec must be H.264 or H.265 to use IFRAME. To clip at the nearest IDR-frame:
 * Choose Nearest IDR. If an IDR-frame is not found at the frame that you specify, MediaConvert uses
 * the next compatible IDR-frame. Note that your output may be shorter than your input clip
 * duration. To clip at the nearest I-frame: Choose Nearest I-frame. If an I-frame is not found at
 * the frame that you specify, MediaConvert uses the next compatible I-frame. Note that your output
 * may be shorter than your input
 */
export const FrameControl = {
  NearestIdrframe: "NEAREST_IDRFRAME",
  NearestIframe: "NEAREST_IFRAME",
} as const;
export type FrameControl = (typeof FrameControl)[keyof typeof FrameControl] | (string & {});

export const frameControlSchema: EnumSchema<FrameControl> = s.enumOf<FrameControl>(FrameControl);
