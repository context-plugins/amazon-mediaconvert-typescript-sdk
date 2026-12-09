import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDurationSchema, type AudioDuration } from "./audio-duration.js";
import { clapAtomSchema, type ClapAtom } from "./clap-atom.js";
import { cslgAtomSchema, type CslgAtom } from "./cslg-atom.js";
import { mpeg2FourCcControlSchema, type Mpeg2FourCcControl } from "./mpeg2-four-cc-control.js";
import { paddingControlSchema, type PaddingControl } from "./padding-control.js";
import { referenceSchema, type Reference } from "./reference.js";

export type MovSettings = {
  /**
   * Specify this setting only when your output will be consumed by a downstream repackaging
   * workflow that is sensitive to very small duration differences between video and audio. For this
   * situation, choose Match video duration. In all other cases, keep the default value, Default
   * codec duration. When you choose Match video duration, MediaConvert pads the output audio
   * streams with silence or trims them to ensure that the total duration of each audio stream is at
   * least as long as the total duration of the video stream. After padding or trimming, the audio
   * stream duration is no more than one frame lon
   */
  audioDuration?: AudioDuration;
  /** When enabled, include 'clap' atom if appropriate for the video output settings. */
  clapAtom?: ClapAtom;
  /**
   * When enabled, file composition times will start at zero, composition times in the 'ctts'
   * (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift
   * least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with
   * Apple players and tools.
   */
  cslgAtom?: CslgAtom;
  /**
   * When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes.
   * This increases compatibility with Apple editors and players, but may decrease compatibility
   * with other players. Only applicable when the video codec is MPEG2.
   */
  mpeg2FourCcControl?: Mpeg2FourCcControl;
  /**
   * Unless you need Omneon compatibility: Keep the default value, None. To make this output
   * compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the
   * 'elst' edit list atom. Note that this might cause file rejections when a recipient of the
   * output file doesn't expect this extra padding.
   */
  paddingControl?: PaddingControl;
  /** Always keep the default value (SELF_CONTAINED) for this setting. */
  reference?: Reference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const movSettingsSchema: Schema<MovSettings> = s.object<MovSettings>(
  {
    audioDuration: s.optional(s.lazy(() => audioDurationSchema)),
    clapAtom: s.optional(s.lazy(() => clapAtomSchema)),
    cslgAtom: s.optional(s.lazy(() => cslgAtomSchema)),
    mpeg2FourCcControl: s.optional(s.lazy(() => mpeg2FourCcControlSchema)),
    paddingControl: s.optional(s.lazy(() => paddingControlSchema)),
    reference: s.optional(s.lazy(() => referenceSchema)),
    _keysMap: {
      audioDuration: "AudioDuration",
      clapAtom: "ClapAtom",
      cslgAtom: "CslgAtom",
      mpeg2FourCcControl: "Mpeg2FourCCControl",
      paddingControl: "PaddingControl",
      reference: "Reference",
    },
  },
  { additionalProperties: s.json() },
);
