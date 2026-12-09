import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeAwsElementalMediaConvertJobTemplatesApiSchema,
  type ModeAwsElementalMediaConvertJobTemplatesApi,
} from "./mode-aws-elemental-media-convert-job-templates-api.js";

export type AccelerationSettings = {
  /** Specify the conditions when the service will run your job with accelerated transcoding. */
  mode: ModeAwsElementalMediaConvertJobTemplatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accelerationSettingsSchema: Schema<AccelerationSettings> = s.object<AccelerationSettings>(
  {
    mode: modeAwsElementalMediaConvertJobTemplatesApiSchema,
    _keysMap: {
      mode: "Mode",
    },
  },
  { additionalProperties: s.json() },
);
