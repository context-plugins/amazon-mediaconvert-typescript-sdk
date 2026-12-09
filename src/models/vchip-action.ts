import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not
 * be changed. If you select STRIP, any packets will be removed in output captions.
 */
export const VchipAction = {
  Passthrough: "PASSTHROUGH",
  Strip: "STRIP",
} as const;
export type VchipAction = (typeof VchipAction)[keyof typeof VchipAction] | (string & {});

export const vchipActionSchema: EnumSchema<VchipAction> = s.enumOf<VchipAction>(VchipAction);
