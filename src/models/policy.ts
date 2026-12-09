import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpInputsSchema, type HttpInputs } from "./http-inputs.js";
import { httpsInputsSchema, type HttpsInputs } from "./https-inputs.js";
import { s3InputsSchema, type S3Inputs } from "./s3-inputs.js";

export type Policy = {
  /** Allow or disallow jobs that specify HTTP inputs. */
  httpInputs?: HttpInputs;
  /** Allow or disallow jobs that specify HTTPS inputs. */
  httpsInputs?: HttpsInputs;
  /** Allow or disallow jobs that specify Amazon S3 inputs. */
  s3Inputs?: S3Inputs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySchema: Schema<Policy> = s.object<Policy>(
  {
    httpInputs: s.optional(s.lazy(() => httpInputsSchema)),
    httpsInputs: s.optional(s.lazy(() => httpsInputsSchema)),
    s3Inputs: s.optional(s.lazy(() => s3InputsSchema)),
    _keysMap: {
      httpInputs: "HttpInputs",
      httpsInputs: "HttpsInputs",
      s3Inputs: "S3Inputs",
    },
  },
  { additionalProperties: s.json() },
);
