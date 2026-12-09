import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the audio codec for this output. Note that the option passthrough applies only to Dolby
 * Digital, Dolby Digital Plus, AAC LC, AAC HEV1, and AAC HEV2 audio inputs. Make sure that you
 * choose a codec that's supported with your output container:
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio
 * For audio-only outputs, make sure that both your input audio codec and your output audio codec
 * are supported for audio-only workflows. For more information, see:
 * https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-code
 */
export const Codec = {
  Aac: "AAC",
  Mp2: "MP2",
  Mp3: "MP3",
  Wav: "WAV",
  Aiff: "AIFF",
  Ac3: "AC3",
  Ac4: "AC4",
  Eac3: "EAC3",
  Eac3Atmos: "EAC3_ATMOS",
  Vorbis: "VORBIS",
  Opus: "OPUS",
  Passthrough: "PASSTHROUGH",
  Flac: "FLAC",
} as const;
export type Codec = (typeof Codec)[keyof typeof Codec] | (string & {});

export const codecSchema: EnumSchema<Codec> = s.enumOf<Codec>(Codec);
