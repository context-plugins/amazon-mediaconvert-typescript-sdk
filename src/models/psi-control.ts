import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set PSI control for transport stream inputs to specify which data the demux process to scans. *
 * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.
 */
export const PsiControl = {
  IgnorePsi: "IGNORE_PSI",
  UsePsi: "USE_PSI",
} as const;
export type PsiControl = (typeof PsiControl)[keyof typeof PsiControl] | (string & {});

export const psiControlSchema: EnumSchema<PsiControl> = s.enumOf<PsiControl>(PsiControl);
