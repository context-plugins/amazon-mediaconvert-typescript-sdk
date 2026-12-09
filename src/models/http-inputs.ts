import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Allow or disallow jobs that specify HTTP inputs. */
export const HttpInputs = {
  Allowed: "ALLOWED",
  Disallowed: "DISALLOWED",
} as const;
export type HttpInputs = (typeof HttpInputs)[keyof typeof HttpInputs] | (string & {});

export const httpInputsSchema: EnumSchema<HttpInputs> = s.enumOf<HttpInputs>(HttpInputs);
