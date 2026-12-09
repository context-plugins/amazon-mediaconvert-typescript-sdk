import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ListBy = {
  Name: "NAME",
  CreationDate: "CREATION_DATE",
  System: "SYSTEM",
} as const;
export type ListBy = (typeof ListBy)[keyof typeof ListBy] | (string & {});

export const listBySchema: EnumSchema<ListBy> = s.enumOf<ListBy>(ListBy);
