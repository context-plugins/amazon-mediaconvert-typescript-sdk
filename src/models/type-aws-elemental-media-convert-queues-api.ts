import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether this on-demand queue is system or custom. System queues are built in. You can't
 * modify or delete system queues. You can create and modify custom queues.
 */
export const TypeAwsElementalMediaConvertQueuesApi = {
  System: "SYSTEM",
  Custom: "CUSTOM",
} as const;
export type TypeAwsElementalMediaConvertQueuesApi =
  | (typeof TypeAwsElementalMediaConvertQueuesApi)[keyof typeof TypeAwsElementalMediaConvertQueuesApi]
  | (string & {});

export const typeAwsElementalMediaConvertQueuesApiSchema: EnumSchema<TypeAwsElementalMediaConvertQueuesApi> =
  s.enumOf<TypeAwsElementalMediaConvertQueuesApi>(TypeAwsElementalMediaConvertQueuesApi);
