import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Add texture and detail to areas of your input video content that were lost after applying the
 * Advanced input filter. To adaptively add texture and reduce softness: Choose Enabled. To not add
 * any texture: Keep the default value, Disabled. We recommend that you choose Disabled for input
 * video content that doesn't have texture, including screen recordings, computer graphics, or
 * cartoons.
 */
export const AddTexture = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AddTexture = (typeof AddTexture)[keyof typeof AddTexture] | (string & {});

export const addTextureSchema: EnumSchema<AddTexture> = s.enumOf<AddTexture>(AddTexture);
