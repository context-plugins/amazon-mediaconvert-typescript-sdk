import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify this setting only when your output will be consumed by a downstream repackaging workflow
 * that is sensitive to very small duration differences between video and audio. For this situation,
 * choose Match video duration. In all other cases, keep the default value, Default codec duration.
 * When you choose Match video duration, MediaConvert pads the output audio streams with silence or
 * trims them to ensure that the total duration of each audio stream is at least as long as the
 * total duration of the video stream. After padding or trimming, the audio stream duration is no
 * more than one frame lon
 */
export const AudioDuration = {
  DefaultCodecDuration: "DEFAULT_CODEC_DURATION",
  MatchVideoDuration: "MATCH_VIDEO_DURATION",
} as const;
export type AudioDuration = (typeof AudioDuration)[keyof typeof AudioDuration] | (string & {});

export const audioDurationSchema: EnumSchema<AudioDuration> = s.enumOf<AudioDuration>(AudioDuration);
