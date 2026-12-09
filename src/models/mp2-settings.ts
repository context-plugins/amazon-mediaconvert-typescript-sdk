import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDescriptionMixSchema, type AudioDescriptionMix } from "./audio-description-mix.js";

export type Mp2Settings = {
  /**
   * Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description
   * (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream
   * systems that this stream contains "broadcaster mixed AD". Note that the input received by the
   * encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose
   * BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and
   * FollowInputAudioType. Choose NONE when the input does not contain pre-mixed audio + audio
   * description (AD). In this case, the encoder will use
   */
  audioDescriptionMix?: AudioDescriptionMix;
  /** Specify the average bitrate in bits per second. */
  bitrate?: number;
  /**
   * Set Channels to specify the number of channels in this output audio track. Choosing Follow
   * input will use the number of channels found in the audio source; choosing Mono will give you 1
   * output channel; choosing Stereo will give you 2. In the API, valid values are 0, 1, and 2.
   */
  channels?: number;
  /** Sample rate in Hz. */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mp2SettingsSchema: Schema<Mp2Settings> = s.object<Mp2Settings>(
  {
    audioDescriptionMix: s.optional(s.lazy(() => audioDescriptionMixSchema)),
    bitrate: s.optional(s.int()),
    channels: s.optional(s.int()),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      audioDescriptionMix: "AudioDescriptionMix",
      bitrate: "Bitrate",
      channels: "Channels",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
