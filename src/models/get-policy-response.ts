import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type GetPolicyResponse = {
  policy?: Policy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyResponseSchema: Schema<GetPolicyResponse> = s.object<GetPolicyResponse>(
  {
    policy: s.optional(s.lazy(() => policySchema)),
    _keysMap: {
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
