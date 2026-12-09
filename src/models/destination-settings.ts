import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DestinationSettingsSchema, type S3DestinationSettings } from "./s3-destination-settings.js";

export type DestinationSettings = {
  s3Settings?: S3DestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSettingsSchema: Schema<DestinationSettings> = s.object<DestinationSettings>(
  {
    s3Settings: s.optional(s.lazy(() => s3DestinationSettingsSchema)),
    _keysMap: {
      s3Settings: "S3Settings",
    },
  },
  { additionalProperties: s.json() },
);
