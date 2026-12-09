import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { copyProtectionActionSchema, type CopyProtectionAction } from "./copy-protection-action.js";
import { vchipActionSchema, type VchipAction } from "./vchip-action.js";

export type ExtendedDataServices = {
  /**
   * The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH,
   * packets will not be changed. If you select STRIP, any packets will be removed in output
   * captions.
   */
  copyProtectionAction?: CopyProtectionAction;
  /**
   * The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not
   * be changed. If you select STRIP, any packets will be removed in output captions.
   */
  vchipAction?: VchipAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extendedDataServicesSchema: Schema<ExtendedDataServices> = s.object<ExtendedDataServices>(
  {
    copyProtectionAction: s.optional(s.lazy(() => copyProtectionActionSchema)),
    vchipAction: s.optional(s.lazy(() => vchipActionSchema)),
    _keysMap: {
      copyProtectionAction: "CopyProtectionAction",
      vchipAction: "VchipAction",
    },
  },
  { additionalProperties: s.json() },
);
