import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to "padded" to force MediaConvert to add padding to the frame, to obtain a frame that is a
 * whole multiple of the tile size. If you are setting up the picture as a tile, you must enter
 * "padded". In all other configurations, you typically enter "none".
 */
export const TilePadding = {
  None: "NONE",
  Padded: "PADDED",
} as const;
export type TilePadding = (typeof TilePadding)[keyof typeof TilePadding] | (string & {});

export const tilePaddingSchema: EnumSchema<TilePadding> = s.enumOf<TilePadding>(TilePadding);
