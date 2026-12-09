import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { afdSignalingSchema, type AfdSignaling } from "./afd-signaling.js";
import { mxfXavcProfileSettingsSchema, type MxfXavcProfileSettings } from "./mxf-xavc-profile-settings.js";
import { profileSchema, type Profile } from "./profile.js";
import {
  uncompressedAudioWrappingSchema,
  type UncompressedAudioWrapping,
} from "./uncompressed-audio-wrapping.js";

export type MxfSettings = {
  /**
   * Optional. When you have AFD signaling set up in your output video stream, use this setting to
   * choose whether to also include it in the MXF wrapper. Choose Don't copy to exclude AFD
   * signaling from the MXF wrapper. Choose Copy from video stream to copy the AFD values from the
   * video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD
   * values remain in the video stream. Related settings: To set up your output to include or
   * exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD
   * signaling under the output's video encoding settings.
   */
  afdSignaling?: AfdSignaling;
  /**
   * Specify the MXF profile, also called shim, for this output. To automatically select a profile
   * according to your output video codec and resolution, leave blank. For a list of codecs
   * supported with each MXF profile, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html.
   * For more information about the automatic selection behavior, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.
   */
  profile?: Profile;
  /**
   * Choose the audio frame wrapping mode for PCM tracks in MXF outputs. AUTO (default): Uses
   * codec-appropriate defaults - BWF for H.264/AVC, AES3 for MPEG2/XDCAM. AES3: Use AES3 frame
   * wrapping with SMPTE-compliant descriptors. This setting only takes effect when the MXF profile
   * is OP1a.
   */
  uncompressedAudioWrapping?: UncompressedAudioWrapping;
  xavcProfileSettings?: MxfXavcProfileSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mxfSettingsSchema: Schema<MxfSettings> = s.object<MxfSettings>(
  {
    afdSignaling: s.optional(s.lazy(() => afdSignalingSchema)),
    profile: s.optional(s.lazy(() => profileSchema)),
    uncompressedAudioWrapping: s.optional(s.lazy(() => uncompressedAudioWrappingSchema)),
    xavcProfileSettings: s.optional(s.lazy(() => mxfXavcProfileSettingsSchema)),
    _keysMap: {
      afdSignaling: "AfdSignaling",
      profile: "Profile",
      uncompressedAudioWrapping: "UncompressedAudioWrapping",
      xavcProfileSettings: "XavcProfileSettings",
    },
  },
  { additionalProperties: s.json() },
);
