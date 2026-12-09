import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ListByAwsElementalMediaConvertQueuesApi = {
  Name: "NAME",
  CreationDate: "CREATION_DATE",
} as const;
export type ListByAwsElementalMediaConvertQueuesApi =
  | (typeof ListByAwsElementalMediaConvertQueuesApi)[keyof typeof ListByAwsElementalMediaConvertQueuesApi]
  | (string & {});

export const listByAwsElementalMediaConvertQueuesApiSchema: EnumSchema<ListByAwsElementalMediaConvertQueuesApi> =
  s.enumOf<ListByAwsElementalMediaConvertQueuesApi>(ListByAwsElementalMediaConvertQueuesApi);
