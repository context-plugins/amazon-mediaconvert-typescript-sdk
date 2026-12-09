import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To place the MOOV atom at the beginning of your output, which is useful for progressive
 * downloading: Leave blank or choose Progressive download. To place the MOOV at the end of your
 * output: Choose Normal.
 */
export const MoovPlacement = {
  ProgressiveDownload: "PROGRESSIVE_DOWNLOAD",
  Normal: "NORMAL",
} as const;
export type MoovPlacement = (typeof MoovPlacement)[keyof typeof MoovPlacement] | (string & {});

export const moovPlacementSchema: EnumSchema<MoovPlacement> = s.enumOf<MoovPlacement>(MoovPlacement);
