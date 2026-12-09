import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Certificates2017829Request = {
  /** The ARN of the ACM certificate that you want to associate with your MediaConvert resource. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificates2017829RequestSchema: Schema<Certificates2017829Request> =
  s.object<Certificates2017829Request>(
    {
      arn: s.string(),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
