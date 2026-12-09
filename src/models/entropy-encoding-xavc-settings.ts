import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Choose a specific entropy encoding mode only when you want to override XAVC
 * recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file
 * format specifies given this output's operating point.
 */
export const EntropyEncodingXavcSettings = {
  Auto: "AUTO",
  Cabac: "CABAC",
  Cavlc: "CAVLC",
} as const;
export type EntropyEncodingXavcSettings =
  | (typeof EntropyEncodingXavcSettings)[keyof typeof EntropyEncodingXavcSettings]
  | (string & {});

export const entropyEncodingXavcSettingsSchema: EnumSchema<EntropyEncodingXavcSettings> =
  s.enumOf<EntropyEncodingXavcSettings>(EntropyEncodingXavcSettings);
