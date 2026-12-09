import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ancillarySourceSettingsSchema, type AncillarySourceSettings } from "./ancillary-source-settings.js";
import { dvbSubSourceSettingsSchema, type DvbSubSourceSettings } from "./dvb-sub-source-settings.js";
import { embeddedSourceSettingsSchema, type EmbeddedSourceSettings } from "./embedded-source-settings.js";
import { fileSourceSettingsSchema, type FileSourceSettings } from "./file-source-settings.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";
import { teletextSourceSettingsSchema, type TeletextSourceSettings } from "./teletext-source-settings.js";
import { trackSourceSettingsSchema, type TrackSourceSettings } from "./track-source-settings.js";
import { webvttHlsSourceSettingsSchema, type WebvttHlsSourceSettings } from "./webvtt-hls-source-settings.js";

export type CaptionSourceSettings = {
  ancillarySourceSettings?: AncillarySourceSettings;
  dvbSubSourceSettings?: DvbSubSourceSettings;
  embeddedSourceSettings?: EmbeddedSourceSettings;
  fileSourceSettings?: FileSourceSettings;
  /**
   * Use Source to identify the format of your input captions. The service cannot auto-detect
   * caption format.
   */
  sourceType?: SourceType;
  teletextSourceSettings?: TeletextSourceSettings;
  trackSourceSettings?: TrackSourceSettings;
  webvttHlsSourceSettings?: WebvttHlsSourceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionSourceSettingsSchema: Schema<CaptionSourceSettings> = s.object<CaptionSourceSettings>(
  {
    ancillarySourceSettings: s.optional(s.lazy(() => ancillarySourceSettingsSchema)),
    dvbSubSourceSettings: s.optional(s.lazy(() => dvbSubSourceSettingsSchema)),
    embeddedSourceSettings: s.optional(s.lazy(() => embeddedSourceSettingsSchema)),
    fileSourceSettings: s.optional(s.lazy(() => fileSourceSettingsSchema)),
    sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
    teletextSourceSettings: s.optional(s.lazy(() => teletextSourceSettingsSchema)),
    trackSourceSettings: s.optional(s.lazy(() => trackSourceSettingsSchema)),
    webvttHlsSourceSettings: s.optional(s.lazy(() => webvttHlsSourceSettingsSchema)),
    _keysMap: {
      ancillarySourceSettings: "AncillarySourceSettings",
      dvbSubSourceSettings: "DvbSubSourceSettings",
      embeddedSourceSettings: "EmbeddedSourceSettings",
      fileSourceSettings: "FileSourceSettings",
      sourceType: "SourceType",
      teletextSourceSettings: "TeletextSourceSettings",
      trackSourceSettings: "TrackSourceSettings",
      webvttHlsSourceSettings: "WebvttHlsSourceSettings",
    },
  },
  { additionalProperties: s.json() },
);
