import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you set Noise reducer to Temporal, the bandwidth and sharpness of your output is reduced.
 * You can optionally use Post temporal sharpening to apply sharpening to the edges of your output.
 * Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer
 * smaller. The default behavior, Auto, allows the transcoder to determine whether to apply
 * sharpening, depending on your input type and quality. When you set Post temporal sharpening to
 * Enabled, specify how much sharpening is applied using Post temporal sharpening strength. Set Post
 * temporal sharpening to Disabl
 */
export const PostTemporalSharpening = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Auto: "AUTO",
} as const;
export type PostTemporalSharpening =
  | (typeof PostTemporalSharpening)[keyof typeof PostTemporalSharpening]
  | (string & {});

export const postTemporalSharpeningSchema: EnumSchema<PostTemporalSharpening> =
  s.enumOf<PostTemporalSharpening>(PostTemporalSharpening);
