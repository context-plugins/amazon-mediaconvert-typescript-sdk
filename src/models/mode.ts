import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints
 * if any exist, or to create an endpoint for you and return it if one doesn't already exist.
 * Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.
 */
export const Mode = {
  Default: "DEFAULT",
  GetOnly: "GET_ONLY",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
