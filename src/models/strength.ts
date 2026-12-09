import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you
 * choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video
 * quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction,
 * choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur
 * a slight increase in the softness of your output.
 */
export const Strength = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Auto: "AUTO",
  Off: "OFF",
} as const;
export type Strength = (typeof Strength)[keyof typeof Strength] | (string & {});

export const strengthSchema: EnumSchema<Strength> = s.enumOf<Strength>(Strength);
