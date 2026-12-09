import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optionally specify the amount of sharpening to apply when you use the Advanced input filter.
 * Sharpening adds contrast to the edges of your video content and can reduce softness. To apply no
 * sharpening: Keep the default value, Off. To apply a minimal amount of sharpening choose Low, or
 * for the maximum choose High.
 */
export const Sharpening = {
  Off: "OFF",
  Low: "LOW",
  High: "HIGH",
} as const;
export type Sharpening = (typeof Sharpening)[keyof typeof Sharpening] | (string & {});

export const sharpeningSchema: EnumSchema<Sharpening> = s.enumOf<Sharpening>(Sharpening);
