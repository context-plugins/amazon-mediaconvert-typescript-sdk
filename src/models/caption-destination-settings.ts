import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  burninDestinationSettingsSchema,
  type BurninDestinationSettings,
} from "./burnin-destination-settings.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";
import {
  dvbSubDestinationSettingsSchema,
  type DvbSubDestinationSettings,
} from "./dvb-sub-destination-settings.js";
import {
  embeddedDestinationSettingsSchema,
  type EmbeddedDestinationSettings,
} from "./embedded-destination-settings.js";
import { imscDestinationSettingsSchema, type ImscDestinationSettings } from "./imsc-destination-settings.js";
import { sccDestinationSettingsSchema, type SccDestinationSettings } from "./scc-destination-settings.js";
import { srtDestinationSettingsSchema, type SrtDestinationSettings } from "./srt-destination-settings.js";
import {
  teletextDestinationSettingsSchema,
  type TeletextDestinationSettings,
} from "./teletext-destination-settings.js";
import { ttmlDestinationSettingsSchema, type TtmlDestinationSettings } from "./ttml-destination-settings.js";
import {
  webvttDestinationSettingsSchema,
  type WebvttDestinationSettings,
} from "./webvtt-destination-settings.js";

export type CaptionDestinationSettings = {
  burninDestinationSettings?: BurninDestinationSettings;
  /**
   * Specify the format for this set of captions on this output. The default format is embedded
   * without SCTE-20. Note that your choice of video output container constrains your choice of
   * output captions format. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are
   * using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose
   * SCTE-20 plus embedded. To create a non-compliant output where the embedded captions come first,
   * choose Embedded plus SCTE-20.
   */
  destinationType?: DestinationType;
  dvbSubDestinationSettings?: DvbSubDestinationSettings;
  embeddedDestinationSettings?: EmbeddedDestinationSettings;
  imscDestinationSettings?: ImscDestinationSettings;
  sccDestinationSettings?: SccDestinationSettings;
  srtDestinationSettings?: SrtDestinationSettings;
  teletextDestinationSettings?: TeletextDestinationSettings;
  ttmlDestinationSettings?: TtmlDestinationSettings;
  webvttDestinationSettings?: WebvttDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionDestinationSettingsSchema: Schema<CaptionDestinationSettings> =
  s.object<CaptionDestinationSettings>(
    {
      burninDestinationSettings: s.optional(s.lazy(() => burninDestinationSettingsSchema)),
      destinationType: s.optional(s.lazy(() => destinationTypeSchema)),
      dvbSubDestinationSettings: s.optional(s.lazy(() => dvbSubDestinationSettingsSchema)),
      embeddedDestinationSettings: s.optional(s.lazy(() => embeddedDestinationSettingsSchema)),
      imscDestinationSettings: s.optional(s.lazy(() => imscDestinationSettingsSchema)),
      sccDestinationSettings: s.optional(s.lazy(() => sccDestinationSettingsSchema)),
      srtDestinationSettings: s.optional(s.lazy(() => srtDestinationSettingsSchema)),
      teletextDestinationSettings: s.optional(s.lazy(() => teletextDestinationSettingsSchema)),
      ttmlDestinationSettings: s.optional(s.lazy(() => ttmlDestinationSettingsSchema)),
      webvttDestinationSettings: s.optional(s.lazy(() => webvttDestinationSettingsSchema)),
      _keysMap: {
        burninDestinationSettings: "BurninDestinationSettings",
        destinationType: "DestinationType",
        dvbSubDestinationSettings: "DvbSubDestinationSettings",
        embeddedDestinationSettings: "EmbeddedDestinationSettings",
        imscDestinationSettings: "ImscDestinationSettings",
        sccDestinationSettings: "SccDestinationSettings",
        srtDestinationSettings: "SrtDestinationSettings",
        teletextDestinationSettings: "TeletextDestinationSettings",
        ttmlDestinationSettings: "TtmlDestinationSettings",
        webvttDestinationSettings: "WebvttDestinationSettings",
      },
    },
    { additionalProperties: s.json() },
  );
