import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.
 */
export const Tiles = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type Tiles = (typeof Tiles)[keyof typeof Tiles] | (string & {});

export const tilesSchema: EnumSchema<Tiles> = s.enumOf<Tiles>(Tiles);
