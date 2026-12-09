import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a
 * file in an MPEG2-TS container. Keep the default value Automatic to create an audio-only file in a
 * raw container. Regardless of the value that you specify here, if this output has video, the
 * service will place the output into an MPEG2-TS container.
 */
export const AudioOnlyContainer = {
  Automatic: "AUTOMATIC",
  M2Ts: "M2TS",
} as const;
export type AudioOnlyContainer = (typeof AudioOnlyContainer)[keyof typeof AudioOnlyContainer] | (string & {});

export const audioOnlyContainerSchema: EnumSchema<AudioOnlyContainer> =
  s.enumOf<AudioOnlyContainer>(AudioOnlyContainer);
