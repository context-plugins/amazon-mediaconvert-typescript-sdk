import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP.
 * Choose Allow to allow the encoder to use B-frames as reference frames. Choose Don't allow to
 * prevent the encoder from using B-frames as reference frames.
 */
export const GopBReferenceVariantApmjxv = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type GopBReferenceVariantApmjxv =
  | (typeof GopBReferenceVariantApmjxv)[keyof typeof GopBReferenceVariantApmjxv]
  | (string & {});

export const gopBReferenceVariantApmjxvSchema: EnumSchema<GopBReferenceVariantApmjxv> =
  s.enumOf<GopBReferenceVariantApmjxv>(GopBReferenceVariantApmjxv);
