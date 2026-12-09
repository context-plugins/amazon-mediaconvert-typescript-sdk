import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation
 * Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops
 * captions and data packets with lesser PTS values). Keep the default value to allow all PTS
 * values.
 */
export const DataPtsControl = {
  Auto: "AUTO",
  AlignToVideo: "ALIGN_TO_VIDEO",
} as const;
export type DataPtsControl = (typeof DataPtsControl)[keyof typeof DataPtsControl] | (string & {});

export const dataPtsControlSchema: EnumSchema<DataPtsControl> = s.enumOf<DataPtsControl>(DataPtsControl);
