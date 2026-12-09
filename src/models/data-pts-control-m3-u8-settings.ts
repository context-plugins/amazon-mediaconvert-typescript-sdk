import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation
 * Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops
 * captions and data packets with lesser PTS values). Keep the default value AUTO to allow all PTS
 * values.
 */
export const DataPtsControlM3U8Settings = {
  Auto: "AUTO",
  AlignToVideo: "ALIGN_TO_VIDEO",
} as const;
export type DataPtsControlM3U8Settings =
  | (typeof DataPtsControlM3U8Settings)[keyof typeof DataPtsControlM3U8Settings]
  | (string & {});

export const dataPtsControlM3U8SettingsSchema: EnumSchema<DataPtsControlM3U8Settings> =
  s.enumOf<DataPtsControlM3U8Settings>(DataPtsControlM3U8Settings);
