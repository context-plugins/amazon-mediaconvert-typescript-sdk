import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Allow or disallow jobs that specify Amazon S3 inputs. */
export const S3Inputs = {
  Allowed: "ALLOWED",
  Disallowed: "DISALLOWED",
} as const;
export type S3Inputs = (typeof S3Inputs)[keyof typeof S3Inputs] | (string & {});

export const s3InputsSchema: EnumSchema<S3Inputs> = s.enumOf<S3Inputs>(S3Inputs);
