import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PageType = {
  PageTypeInitial: "PAGE_TYPE_INITIAL",
  PageTypeSubtitle: "PAGE_TYPE_SUBTITLE",
  PageTypeAddlInfo: "PAGE_TYPE_ADDL_INFO",
  PageTypeProgramSchedule: "PAGE_TYPE_PROGRAM_SCHEDULE",
  PageTypeHearingImpairedSubtitle: "PAGE_TYPE_HEARING_IMPAIRED_SUBTITLE",
} as const;
export type PageType = (typeof PageType)[keyof typeof PageType] | (string & {});

export const pageTypeSchema: EnumSchema<PageType> = s.enumOf<PageType>(PageType);
