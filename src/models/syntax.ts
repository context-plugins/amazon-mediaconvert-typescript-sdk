import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Produces a bitstream compliant with SMPTE RP-2027. */
export const Syntax = {
  Default: "DEFAULT",
  Rp2027: "RP2027",
} as const;
export type Syntax = (typeof Syntax)[keyof typeof Syntax] | (string & {});

export const syntaxSchema: EnumSchema<Syntax> = s.enumOf<Syntax>(Syntax);
