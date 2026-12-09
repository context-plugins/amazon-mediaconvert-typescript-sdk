import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder
 * that supplied this audio data. If audio was not supplied from one of these streams, then the
 * static metadata settings will be used.
 */
export const MetadataControl = {
  FollowInput: "FOLLOW_INPUT",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type MetadataControl = (typeof MetadataControl)[keyof typeof MetadataControl] | (string & {});

export const metadataControlSchema: EnumSchema<MetadataControl> = s.enumOf<MetadataControl>(MetadataControl);
