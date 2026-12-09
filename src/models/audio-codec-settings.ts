import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aacSettingsSchema, type AacSettings } from "./aac-settings.js";
import { ac3SettingsSchema, type Ac3Settings } from "./ac3-settings.js";
import { ac4SettingsSchema, type Ac4Settings } from "./ac4-settings.js";
import { aiffSettingsSchema, type AiffSettings } from "./aiff-settings.js";
import { codecSchema, type Codec } from "./codec.js";
import { eac3AtmosSettingsSchema, type Eac3AtmosSettings } from "./eac3-atmos-settings.js";
import { eac3SettingsSchema, type Eac3Settings } from "./eac3-settings.js";
import { flacSettingsSchema, type FlacSettings } from "./flac-settings.js";
import { mp2SettingsSchema, type Mp2Settings } from "./mp2-settings.js";
import { mp3SettingsSchema, type Mp3Settings } from "./mp3-settings.js";
import { opusSettingsSchema, type OpusSettings } from "./opus-settings.js";
import { vorbisSettingsSchema, type VorbisSettings } from "./vorbis-settings.js";
import { wavSettingsSchema, type WavSettings } from "./wav-settings.js";

export type AudioCodecSettings = {
  aacSettings?: AacSettings;
  ac3Settings?: Ac3Settings;
  ac4Settings?: Ac4Settings;
  aiffSettings?: AiffSettings;
  /**
   * Choose the audio codec for this output. Note that the option passthrough applies only to Dolby
   * Digital, Dolby Digital Plus, AAC LC, AAC HEV1, and AAC HEV2 audio inputs. Make sure that you
   * choose a codec that's supported with your output container:
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio
   * For audio-only outputs, make sure that both your input audio codec and your output audio codec
   * are supported for audio-only workflows. For more information, see:
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-code
   */
  codec?: Codec;
  eac3AtmosSettings?: Eac3AtmosSettings;
  eac3Settings?: Eac3Settings;
  flacSettings?: FlacSettings;
  mp2Settings?: Mp2Settings;
  mp3Settings?: Mp3Settings;
  opusSettings?: OpusSettings;
  vorbisSettings?: VorbisSettings;
  wavSettings?: WavSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioCodecSettingsSchema: Schema<AudioCodecSettings> = s.object<AudioCodecSettings>(
  {
    aacSettings: s.optional(s.lazy(() => aacSettingsSchema)),
    ac3Settings: s.optional(s.lazy(() => ac3SettingsSchema)),
    ac4Settings: s.optional(s.lazy(() => ac4SettingsSchema)),
    aiffSettings: s.optional(s.lazy(() => aiffSettingsSchema)),
    codec: s.optional(s.lazy(() => codecSchema)),
    eac3AtmosSettings: s.optional(s.lazy(() => eac3AtmosSettingsSchema)),
    eac3Settings: s.optional(s.lazy(() => eac3SettingsSchema)),
    flacSettings: s.optional(s.lazy(() => flacSettingsSchema)),
    mp2Settings: s.optional(s.lazy(() => mp2SettingsSchema)),
    mp3Settings: s.optional(s.lazy(() => mp3SettingsSchema)),
    opusSettings: s.optional(s.lazy(() => opusSettingsSchema)),
    vorbisSettings: s.optional(s.lazy(() => vorbisSettingsSchema)),
    wavSettings: s.optional(s.lazy(() => wavSettingsSchema)),
    _keysMap: {
      aacSettings: "AacSettings",
      ac3Settings: "Ac3Settings",
      ac4Settings: "Ac4Settings",
      aiffSettings: "AiffSettings",
      codec: "Codec",
      eac3AtmosSettings: "Eac3AtmosSettings",
      eac3Settings: "Eac3Settings",
      flacSettings: "FlacSettings",
      mp2Settings: "Mp2Settings",
      mp3Settings: "Mp3Settings",
      opusSettings: "OpusSettings",
      vorbisSettings: "VorbisSettings",
      wavSettings: "WavSettings",
    },
  },
  { additionalProperties: s.json() },
);
