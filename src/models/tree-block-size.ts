import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Select the tree block size used for encoding. If you enter "auto", the encoder will pick the best
 * size. If you are setting up the picture as a tile, you must set this to 32x32. In all other
 * configurations, you typically enter "auto".
 */
export const TreeBlockSize = {
  Auto: "AUTO",
  TreeSize32X32: "TREE_SIZE_32X32",
} as const;
export type TreeBlockSize = (typeof TreeBlockSize)[keyof typeof TreeBlockSize] | (string & {});

export const treeBlockSizeSchema: EnumSchema<TreeBlockSize> = s.enumOf<TreeBlockSize>(TreeBlockSize);
