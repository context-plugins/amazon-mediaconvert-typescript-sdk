import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE
 * standard. For more information about SPEKE, see
 * https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.
 */
export const TypeSpeke = {
  Speke: "SPEKE",
  StaticKey: "STATIC_KEY",
} as const;
export type TypeSpeke = (typeof TypeSpeke)[keyof typeof TypeSpeke] | (string & {});

export const typeSpekeSchema: EnumSchema<TypeSpeke> = s.enumOf<TypeSpeke>(TypeSpeke);
