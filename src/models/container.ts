import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Container for this output. Some containers require a container settings object. If not specified,
 * the default object will be created.
 */
export const Container = {
  F4V: "F4V",
  Gif: "GIF",
  Ismv: "ISMV",
  M2Ts: "M2TS",
  M3U8: "M3U8",
  Cmfc: "CMFC",
  Mov: "MOV",
  Mp4: "MP4",
  Mpd: "MPD",
  Mxf: "MXF",
  Ogg: "OGG",
  Webm: "WEBM",
  Raw: "RAW",
  Y4M: "Y4M",
} as const;
export type Container = (typeof Container)[keyof typeof Container] | (string & {});

export const containerSchema: EnumSchema<Container> = s.enumOf<Container>(Container);
