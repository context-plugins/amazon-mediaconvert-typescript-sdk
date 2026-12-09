import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Choose an Amazon S3 canned ACL for MediaConvert to apply to this output. */
export const CannedAcl = {
  PublicRead: "PUBLIC_READ",
  AuthenticatedRead: "AUTHENTICATED_READ",
  BucketOwnerRead: "BUCKET_OWNER_READ",
  BucketOwnerFullControl: "BUCKET_OWNER_FULL_CONTROL",
} as const;
export type CannedAcl = (typeof CannedAcl)[keyof typeof CannedAcl] | (string & {});

export const cannedAclSchema: EnumSchema<CannedAcl> = s.enumOf<CannedAcl>(CannedAcl);
