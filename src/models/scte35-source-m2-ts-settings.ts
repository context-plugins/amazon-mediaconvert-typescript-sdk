import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For SCTE-35 markers from your input-- Choose Passthrough if you want SCTE-35 markers that appear
 * in your input to also appear in this output. Choose None if you don't want SCTE-35 markers in
 * this output. When your input is an HLS manifest, choose Manifest cues to pass through CUE markers
 * in your HLS manifest as segment boundaries and SCTE-35 markers in this output at each
 * EXT-X-CUE-OUT splice point in the input manifest. For SCTE-35 markers from an ESAM XML document--
 * Choose None. Also provide the ESAM XML as a string in the setting Signal processing notification
 * XML. Also enable ESAM SCTE-35
 */
export const Scte35SourceM2TsSettings = {
  Passthrough: "PASSTHROUGH",
  None: "NONE",
  ManifestCues: "MANIFEST_CUES",
} as const;
export type Scte35SourceM2TsSettings =
  | (typeof Scte35SourceM2TsSettings)[keyof typeof Scte35SourceM2TsSettings]
  | (string & {});

export const scte35SourceM2TsSettingsSchema: EnumSchema<Scte35SourceM2TsSettings> =
  s.enumOf<Scte35SourceM2TsSettings>(Scte35SourceM2TsSettings);
