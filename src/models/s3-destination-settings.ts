import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3DestinationAccessControlSchema,
  type S3DestinationAccessControl,
} from "./s3-destination-access-control.js";
import { s3EncryptionSettingsSchema, type S3EncryptionSettings } from "./s3-encryption-settings.js";
import { storageClassSchema, type StorageClass } from "./storage-class.js";

export type S3DestinationSettings = {
  accessControl?: S3DestinationAccessControl;
  encryption?: S3EncryptionSettings;
  /**
   * Specify the S3 storage class to use for this output. To use your destination's default storage
   * class: Keep the default value, Not set. For more information about S3 storage classes, see
   * https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
   */
  storageClass?: StorageClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationSettingsSchema: Schema<S3DestinationSettings> = s.object<S3DestinationSettings>(
  {
    accessControl: s.optional(s.lazy(() => s3DestinationAccessControlSchema)),
    encryption: s.optional(s.lazy(() => s3EncryptionSettingsSchema)),
    storageClass: s.optional(s.lazy(() => storageClassSchema)),
    _keysMap: {
      accessControl: "AccessControl",
      encryption: "Encryption",
      storageClass: "StorageClass",
    },
  },
  { additionalProperties: s.json() },
);
