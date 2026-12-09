import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The
 * default behavior, Follow source, uses the PAR from your input video for your output. To specify a
 * different PAR in the console, choose any value other than Follow source. When you choose
 * SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator
 * settings.
 */
export const ParControl = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type ParControl = (typeof ParControl)[keyof typeof ParControl] | (string & {});

export const parControlSchema: EnumSchema<ParControl> = s.enumOf<ParControl>(ParControl);
