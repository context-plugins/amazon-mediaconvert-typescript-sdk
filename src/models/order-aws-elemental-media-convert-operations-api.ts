import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. When you request lists of resources, you can specify whether they are sorted in
 * ASCENDING or DESCENDING order. Default varies by resource.
 */
export const OrderAwsElementalMediaConvertOperationsApi = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type OrderAwsElementalMediaConvertOperationsApi =
  | (typeof OrderAwsElementalMediaConvertOperationsApi)[keyof typeof OrderAwsElementalMediaConvertOperationsApi]
  | (string & {});

export const orderAwsElementalMediaConvertOperationsApiSchema: EnumSchema<OrderAwsElementalMediaConvertOperationsApi> =
  s.enumOf<OrderAwsElementalMediaConvertOperationsApi>(OrderAwsElementalMediaConvertOperationsApi);
