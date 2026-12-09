import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type Policy2017829Request = {
  policy: Policy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policy2017829RequestSchema: Schema<Policy2017829Request> = s.object<Policy2017829Request>(
  {
    policy: policySchema,
    _keysMap: {
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
