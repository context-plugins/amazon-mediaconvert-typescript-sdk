import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cannedAclSchema, type CannedAcl } from "./canned-acl.js";

export type S3DestinationAccessControl = {
  /** Choose an Amazon S3 canned ACL for MediaConvert to apply to this output. */
  cannedAcl?: CannedAcl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationAccessControlSchema: Schema<S3DestinationAccessControl> =
  s.object<S3DestinationAccessControl>(
    {
      cannedAcl: s.optional(s.lazy(() => cannedAclSchema)),
      _keysMap: {
        cannedAcl: "CannedAcl",
      },
    },
    { additionalProperties: s.json() },
  );
