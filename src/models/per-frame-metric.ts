import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PerFrameMetric = {
  Psnr: "PSNR",
  Ssim: "SSIM",
  MsSsim: "MS_SSIM",
  PsnrHvs: "PSNR_HVS",
  Vmaf: "VMAF",
  Qvbr: "QVBR",
  ShotChange: "SHOT_CHANGE",
} as const;
export type PerFrameMetric = (typeof PerFrameMetric)[keyof typeof PerFrameMetric] | (string & {});

export const perFrameMetricSchema: EnumSchema<PerFrameMetric> = s.enumOf<PerFrameMetric>(PerFrameMetric);
