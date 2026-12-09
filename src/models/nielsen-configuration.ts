import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NielsenConfiguration = {
  /**
   * Nielsen has discontinued the use of breakout code functionality. If you must include this
   * property, set the value to zero.
   */
  breakoutCode?: number;
  /**
   * Use Distributor ID to specify the distributor ID that is assigned to your organization by
   * Nielsen.
   */
  distributorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nielsenConfigurationSchema: Schema<NielsenConfiguration> = s.object<NielsenConfiguration>(
  {
    breakoutCode: s.optional(s.int()),
    distributorId: s.optional(s.string()),
    _keysMap: {
      breakoutCode: "BreakoutCode",
      distributorId: "DistributorId",
    },
  },
  { additionalProperties: s.json() },
);
