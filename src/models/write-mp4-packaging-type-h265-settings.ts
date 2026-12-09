import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting.
 * Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4
 * container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output
 * compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15
 * 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers
 * but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might
 * not work properly with some down
 */
export const WriteMp4PackagingTypeH265Settings = {
  Hvc1: "HVC1",
  Hev1: "HEV1",
} as const;
export type WriteMp4PackagingTypeH265Settings =
  | (typeof WriteMp4PackagingTypeH265Settings)[keyof typeof WriteMp4PackagingTypeH265Settings]
  | (string & {});

export const writeMp4PackagingTypeH265SettingsSchema: EnumSchema<WriteMp4PackagingTypeH265Settings> =
  s.enumOf<WriteMp4PackagingTypeH265Settings>(WriteMp4PackagingTypeH265Settings);
