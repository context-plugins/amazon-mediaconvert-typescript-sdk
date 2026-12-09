import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed
 * through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is
 * included in the output. Otherwise the value in Audio Type is included in the output. Note that
 * this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to
 * BROADCASTER_MIXED_AD.
 */
export const AudioTypeControl = {
  FollowInput: "FOLLOW_INPUT",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type AudioTypeControl = (typeof AudioTypeControl)[keyof typeof AudioTypeControl] | (string & {});

export const audioTypeControlSchema: EnumSchema<AudioTypeControl> =
  s.enumOf<AudioTypeControl>(AudioTypeControl);
