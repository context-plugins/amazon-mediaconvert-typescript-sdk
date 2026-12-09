import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to allow B-frames to be referenced by other frame types. To use reference
 * B-frames when your GOP structure has 1 or more B-frames: Leave blank or keep the default value
 * Enabled. We recommend that you choose Enabled to help improve the video quality of your output
 * relative to its bitrate. To not use reference B-frames: Choose Disabled.
 */
export const GopBReference = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type GopBReference = (typeof GopBReference)[keyof typeof GopBReference] | (string & {});

export const gopBReferenceSchema: EnumSchema<GopBReference> = s.enumOf<GopBReference>(GopBReference);
