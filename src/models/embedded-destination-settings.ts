import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmbeddedDestinationSettings = {
  /**
   * Ignore this setting unless your input captions are SCC format and your output captions are
   * embedded in the video stream. Specify a CC number for each captions channel in this output. If
   * you have two channels, choose CC numbers that aren't in the same field. For example, choose 1
   * and 3. For more information, see
   * https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.
   */
  destination608ChannelNumber?: number;
  /**
   * Ignore this setting unless your input captions are SCC format and you want both 608 and 708
   * captions embedded in your output stream. Optionally, specify the 708 service number for each
   * output captions channel. Choose a different number for each channel. To use this setting, also
   * set Force 608 to 708 upconvert to Upconvert in your input captions selector settings. If you
   * choose to upconvert but don't specify a 708 service number, MediaConvert uses the number that
   * you specify for CC channel number for the 708 service number. For more information, see
   * https://docs.aws.amazon.com/console/mediaconv
   */
  destination708ServiceNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddedDestinationSettingsSchema: Schema<EmbeddedDestinationSettings> =
  s.object<EmbeddedDestinationSettings>(
    {
      destination608ChannelNumber: s.optional(s.int()),
      destination708ServiceNumber: s.optional(s.int()),
      _keysMap: {
        destination608ChannelNumber: "Destination608ChannelNumber",
        destination708ServiceNumber: "Destination708ServiceNumber",
      },
    },
    { additionalProperties: s.json() },
  );
