import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrackSourceSettings = {
  /**
   * Use this setting to select a single captions track from a source. Stream numbers include all
   * tracks in the source file, regardless of type, and correspond to either the order of tracks in
   * the file, or if applicable, the stream number metadata of the track. Although all tracks count
   * toward these stream numbers, in this caption selector context, only the stream number of a
   * track containing caption data may be used. To include more than one captions track in your job
   * outputs, create multiple input captions selectors. Specify one stream per selector. If your
   * source file contains a track which is n
   */
  streamNumber?: number;
  /**
   * Use this setting to select a single captions track from a source. Track numbers correspond to
   * the order in the captions source file. For IMF sources, track numbering is based on the order
   * that the captions appear in the CPL. For example, use 1 to select the captions asset that is
   * listed first in the CPL. To include more than one captions track in your job outputs, create
   * multiple input captions selectors. Specify one track per selector. If more types of caption
   * data get recognized in the future, these numberings may shift, but the numberings used for
   * streamNumber will not.
   */
  trackNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackSourceSettingsSchema: Schema<TrackSourceSettings> = s.object<TrackSourceSettings>(
  {
    streamNumber: s.optional(s.int()),
    trackNumber: s.optional(s.int()),
    _keysMap: {
      streamNumber: "StreamNumber",
      trackNumber: "TrackNumber",
    },
  },
  { additionalProperties: s.json() },
);
