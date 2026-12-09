import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35
 * markers in this output at the insertion points that you specify in an ESAM XML document. Provide
 * the document in the setting SCC XML.
 */
export const Scte35Esam = {
  Insert: "INSERT",
  None: "NONE",
} as const;
export type Scte35Esam = (typeof Scte35Esam)[keyof typeof Scte35Esam] | (string & {});

export const scte35EsamSchema: EnumSchema<Scte35Esam> = s.enumOf<Scte35Esam>(Scte35Esam);
