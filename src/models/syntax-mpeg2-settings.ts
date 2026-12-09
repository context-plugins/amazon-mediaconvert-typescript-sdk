import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether this output's video uses the D10 syntax. Keep the default value to not use the
 * syntax. Related settings: When you choose D10 for your MXF profile, you must also set this value
 * to D10.
 */
export const SyntaxMpeg2Settings = {
  Default: "DEFAULT",
  D10: "D_10",
} as const;
export type SyntaxMpeg2Settings =
  | (typeof SyntaxMpeg2Settings)[keyof typeof SyntaxMpeg2Settings]
  | (string & {});

export const syntaxMpeg2SettingsSchema: EnumSchema<SyntaxMpeg2Settings> =
  s.enumOf<SyntaxMpeg2Settings>(SyntaxMpeg2Settings);
