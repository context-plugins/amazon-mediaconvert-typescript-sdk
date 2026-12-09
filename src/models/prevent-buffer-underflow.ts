import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether MediaConvert automatically attempts to prevent decoder buffer underflows in your
 * transport stream output. Use if you are seeing decoder buffer underflows in your output and are
 * unable to increase your transport stream's bitrate. For most workflows: We recommend that you
 * keep the default value, Disabled. To prevent decoder buffer underflows in your output, when
 * possible: Choose Enabled. Note that if MediaConvert prevents a decoder buffer underflow in your
 * output, output video quality is reduced and your job will take longer to complete.
 */
export const PreventBufferUnderflow = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type PreventBufferUnderflow =
  | (typeof PreventBufferUnderflow)[keyof typeof PreventBufferUnderflow]
  | (string & {});

export const preventBufferUnderflowSchema: EnumSchema<PreventBufferUnderflow> =
  s.enumOf<PreventBufferUnderflow>(PreventBufferUnderflow);
