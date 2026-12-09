import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the format for this set of captions on this output. The default format is embedded
 * without SCTE-20. Note that your choice of video output container constrains your choice of output
 * captions format. For more information, see
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using
 * SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus
 * embedded. To create a non-compliant output where the embedded captions come first, choose
 * Embedded plus SCTE-20.
 */
export const DestinationType = {
  BurnIn: "BURN_IN",
  DvbSub: "DVB_SUB",
  Embedded: "EMBEDDED",
  EmbeddedPlusScte20: "EMBEDDED_PLUS_SCTE20",
  Imsc: "IMSC",
  Scte20PlusEmbedded: "SCTE20_PLUS_EMBEDDED",
  Scc: "SCC",
  Srt: "SRT",
  Smi: "SMI",
  Teletext: "TELETEXT",
  Ttml: "TTML",
  Webvtt: "WEBVTT",
} as const;
export type DestinationType = (typeof DestinationType)[keyof typeof DestinationType] | (string & {});

export const destinationTypeSchema: EnumSchema<DestinationType> = s.enumOf<DestinationType>(DestinationType);
