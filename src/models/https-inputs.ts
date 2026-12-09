import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Allow or disallow jobs that specify HTTPS inputs. */
export const HttpsInputs = {
  Allowed: "ALLOWED",
  Disallowed: "DISALLOWED",
} as const;
export type HttpsInputs = (typeof HttpsInputs)[keyof typeof HttpsInputs] | (string & {});

export const httpsInputsSchema: EnumSchema<HttpsInputs> = s.enumOf<HttpsInputs>(HttpsInputs);
