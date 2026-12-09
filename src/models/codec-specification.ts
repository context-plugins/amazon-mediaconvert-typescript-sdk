import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation. */
export const CodecSpecification = {
  Rfc6381: "RFC_6381",
  Rfc4281: "RFC_4281",
} as const;
export type CodecSpecification = (typeof CodecSpecification)[keyof typeof CodecSpecification] | (string & {});

export const codecSpecificationSchema: EnumSchema<CodecSpecification> =
  s.enumOf<CodecSpecification>(CodecSpecification);
