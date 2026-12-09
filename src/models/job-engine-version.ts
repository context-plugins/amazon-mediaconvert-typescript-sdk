import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobEngineVersion = {
  /**
   * The date that this Job engine version expires. Requests to create jobs with an expired version
   * result in a regular job, as if no specific Job engine version was requested.
   */
  expirationDate?: Date;
  /**
   * Use Job engine versions to run jobs for your production workflow on one version, while you test
   * and validate the latest version. Job engine versions represent periodically grouped
   * MediaConvert releases with new features, updates, improvements, and fixes. Job engine versions
   * are in a YYYY-MM-DD format. Note that the Job engine version feature is not publicly available
   * at this time. To request access, contact AWS support.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobEngineVersionSchema: Schema<JobEngineVersion> = s.object<JobEngineVersion>(
  {
    expirationDate: s.optional(s.dateTime()),
    version: s.optional(s.string()),
    _keysMap: {
      expirationDate: "ExpirationDate",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
