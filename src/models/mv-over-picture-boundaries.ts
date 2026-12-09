import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you are setting up the picture as a tile, you must set this to "disabled". In all other
 * configurations, you typically enter "enabled".
 */
export const MvOverPictureBoundaries = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type MvOverPictureBoundaries =
  | (typeof MvOverPictureBoundaries)[keyof typeof MvOverPictureBoundaries]
  | (string & {});

export const mvOverPictureBoundariesSchema: EnumSchema<MvOverPictureBoundaries> =
  s.enumOf<MvOverPictureBoundaries>(MvOverPictureBoundaries);
