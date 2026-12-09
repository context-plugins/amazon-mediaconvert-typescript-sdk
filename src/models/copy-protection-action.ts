import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH,
 * packets will not be changed. If you select STRIP, any packets will be removed in output captions.
 */
export const CopyProtectionAction = {
  Passthrough: "PASSTHROUGH",
  Strip: "STRIP",
} as const;
export type CopyProtectionAction =
  | (typeof CopyProtectionAction)[keyof typeof CopyProtectionAction]
  | (string & {});

export const copyProtectionActionSchema: EnumSchema<CopyProtectionAction> =
  s.enumOf<CopyProtectionAction>(CopyProtectionAction);
