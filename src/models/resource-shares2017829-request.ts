import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceShares2017829Request = {
  /** Specify MediaConvert Job ID or ARN to share */
  jobId: string;
  /** AWS Support case identifier */
  supportCaseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceShares2017829RequestSchema: Schema<ResourceShares2017829Request> =
  s.object<ResourceShares2017829Request>(
    {
      jobId: s.string(),
      supportCaseId: s.string(),
      _keysMap: {
        jobId: "JobId",
        supportCaseId: "SupportCaseId",
      },
    },
    { additionalProperties: s.json() },
  );
