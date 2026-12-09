import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your
 * downstream workflow requires that your DASH manifest use the Dolby channel configuration tag,
 * rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion
 * work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH
 * manifest. Keep the default value, MPEG channel configuration, to have MediaConvert write this:
 * urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration to have MediaConvert
 * write this instead: tag:dolby.com
 */
export const AudioChannelConfigSchemeIdUri = {
  MpegChannelConfiguration: "MPEG_CHANNEL_CONFIGURATION",
  DolbyChannelConfiguration: "DOLBY_CHANNEL_CONFIGURATION",
} as const;
export type AudioChannelConfigSchemeIdUri =
  | (typeof AudioChannelConfigSchemeIdUri)[keyof typeof AudioChannelConfigSchemeIdUri]
  | (string & {});

export const audioChannelConfigSchemeIdUriSchema: EnumSchema<AudioChannelConfigSchemeIdUri> =
  s.enumOf<AudioChannelConfigSchemeIdUri>(AudioChannelConfigSchemeIdUri);
