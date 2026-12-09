import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers. */
export const Specification = {
  Mpeg2: "MPEG2",
  Mpeg4: "MPEG4",
} as const;
export type Specification = (typeof Specification)[keyof typeof Specification] | (string & {});

export const specificationSchema: EnumSchema<Specification> = s.enumOf<Specification>(Specification);
