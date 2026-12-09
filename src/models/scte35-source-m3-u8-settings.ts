import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For SCTE-35 markers from your input-- Choose Passthrough if you want SCTE-35 markers that appear
 * in your input to also appear in this output. Choose None if you don't want SCTE-35 markers in
 * this output. For SCTE-35 markers from an ESAM XML document-- Choose None if you don't want
 * manifest conditioning. Choose Passthrough and choose Ad markers if you do want manifest
 * conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal
 * processing notification XML. For SCTE-35 markers from your input HLS manifest-- Choose Manifest
 * cues to pass through CUE markers in your HLS
 */
export const Scte35SourceM3U8Settings = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
  ManifestCues: "MANIFEST_CUES",
} as const;
export type Scte35SourceM3U8Settings =
  | (typeof Scte35SourceM3U8Settings)[keyof typeof Scte35SourceM3U8Settings]
  | (string & {});

export const scte35SourceM3U8SettingsSchema: EnumSchema<Scte35SourceM3U8Settings> =
  s.enumOf<Scte35SourceM3U8Settings>(Scte35SourceM3U8Settings);
