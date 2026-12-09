import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the conditions when the service will run your job with accelerated transcoding. */
export const ModeAwsElementalMediaConvertJobTemplatesApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Preferred: "PREFERRED",
} as const;
export type ModeAwsElementalMediaConvertJobTemplatesApi =
  | (typeof ModeAwsElementalMediaConvertJobTemplatesApi)[keyof typeof ModeAwsElementalMediaConvertJobTemplatesApi]
  | (string & {});

export const modeAwsElementalMediaConvertJobTemplatesApiSchema: EnumSchema<ModeAwsElementalMediaConvertJobTemplatesApi> =
  s.enumOf<ModeAwsElementalMediaConvertJobTemplatesApi>(ModeAwsElementalMediaConvertJobTemplatesApi);
