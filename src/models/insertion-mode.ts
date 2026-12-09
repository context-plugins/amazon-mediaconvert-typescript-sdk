import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the type of motion graphic asset that you are providing for your overlay. You can choose
 * either a .mov file or a series of .png files.
 */
export const InsertionMode = {
  Mov: "MOV",
  Png: "PNG",
} as const;
export type InsertionMode = (typeof InsertionMode)[keyof typeof InsertionMode] | (string & {});

export const insertionModeSchema: EnumSchema<InsertionMode> = s.enumOf<InsertionMode>(InsertionMode);
