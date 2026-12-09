import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Selects between the DVB and ATSC buffer models for Dolby Digital audio. */
export const AudioBufferModel = {
  Dvb: "DVB",
  Atsc: "ATSC",
} as const;
export type AudioBufferModel = (typeof AudioBufferModel)[keyof typeof AudioBufferModel] | (string & {});

export const audioBufferModelSchema: EnumSchema<AudioBufferModel> =
  s.enumOf<AudioBufferModel>(AudioBufferModel);
