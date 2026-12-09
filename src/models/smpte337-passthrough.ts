import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to pass SMPTE 337M-wrapped audio (such as Dolby E) through without unwrapping.
 * Choose Enabled to pass the SMPTE 337M container through unchanged, treating the track as raw PCM.
 * Choose Disabled (default) to automatically detect and unwrap SMPTE 337M data, extracting the
 * underlying Dolby E programs as separate audio tracks for encoding. When this field is absent, the
 * service defaults to Disabled (auto-unwrap).
 */
export const Smpte337Passthrough = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Smpte337Passthrough =
  | (typeof Smpte337Passthrough)[keyof typeof Smpte337Passthrough]
  | (string & {});

export const smpte337PassthroughSchema: EnumSchema<Smpte337Passthrough> =
  s.enumOf<Smpte337Passthrough>(Smpte337Passthrough);
