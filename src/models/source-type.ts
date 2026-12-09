import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Source to identify the format of your input captions. The service cannot auto-detect caption
 * format.
 */
export const SourceType = {
  Ancillary: "ANCILLARY",
  DvbSub: "DVB_SUB",
  Embedded: "EMBEDDED",
  Scte20: "SCTE20",
  Scc: "SCC",
  Ttml: "TTML",
  Stl: "STL",
  Srt: "SRT",
  Smi: "SMI",
  SmpteTt: "SMPTE_TT",
  Teletext: "TELETEXT",
  NullSource: "NULL_SOURCE",
  Imsc: "IMSC",
  Webvtt: "WEBVTT",
  Tt3Gpp: "TT_3GPP",
} as const;
export type SourceType = (typeof SourceType)[keyof typeof SourceType] | (string & {});

export const sourceTypeSchema: EnumSchema<SourceType> = s.enumOf<SourceType>(SourceType);
