import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The
 * default behavior, Follow source, uses the PAR from your input video for your output. To specify a
 * different PAR, choose any value other than Follow source. When you choose SPECIFIED for this
 * setting, you must also specify values for the parNumerator and parDenominator settings.
 */
export const ParControlVariantWwyoyw = {
  InitializeFromSource: "INITIALIZE_FROM_SOURCE",
  Specified: "SPECIFIED",
} as const;
export type ParControlVariantWwyoyw =
  | (typeof ParControlVariantWwyoyw)[keyof typeof ParControlVariantWwyoyw]
  | (string & {});

export const parControlVariantWwyoywSchema: EnumSchema<ParControlVariantWwyoyw> =
  s.enumOf<ParControlVariantWwyoyw>(ParControlVariantWwyoyw);
