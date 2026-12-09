import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDurationSchema, type AudioDuration } from "./audio-duration.js";
import { c2PaManifestSchema, type C2PaManifest } from "./c2-pa-manifest.js";
import { cslgAtomSchema, type CslgAtom } from "./cslg-atom.js";
import { freeSpaceBoxSchema, type FreeSpaceBox } from "./free-space-box.js";
import { moovPlacementSchema, type MoovPlacement } from "./moov-placement.js";

export type Mp4Settings = {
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
  /**
   * When enabled, a C2PA compliant manifest will be generated, signed and embeded in the output.
   * For more information on C2PA, see https://c2pa.org/specifications/specifications/2.1/index.html
   */
  c2PaManifest?: C2PaManifest;
  /**
   * Specify the name or ARN of the AWS Secrets Manager secret that contains your C2PA public
   * certificate chain in PEM format. Provide a valid secret name or ARN. Note that your
   * MediaConvert service role must allow access to this secret. The public certificate chain is
   * added to the COSE header (x5chain) for signature validation. Include the signer's certificate
   * and all intermediate certificates. Do not include the root certificate. For details on COSE,
   * see: https://opensource.contentauthenticity.org/docs/manifest/signing-manifests
   */
  certificateSecret?: string;
  /**
   * When enabled, file composition times will start at zero, composition times in the 'ctts'
   * (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift
   * least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with
   * Apple players and tools.
   */
  cslgAtom?: CslgAtom;
  /**
   * Ignore this setting unless compliance to the CTTS box version specification matters in your
   * workflow. Specify a value of 1 to set your CTTS box version to 1 and make your output compliant
   * with the specification. When you specify a value of 1, you must also set CSLG atom to the value
   * INCLUDE. Keep the default value 0 to set your CTTS box version to 0. This can provide backward
   * compatibility for some players and packagers.
   */
  cttsVersion?: number;
  /** Inserts a free-space box immediately after the moov box. */
  freeSpaceBox?: FreeSpaceBox;
  /**
   * To place the MOOV atom at the beginning of your output, which is useful for progressive
   * downloading: Leave blank or choose Progressive download. To place the MOOV at the end of your
   * output: Choose Normal.
   */
  moovPlacement?: MoovPlacement;
  /** Overrides the "Major Brand" field in the output file. Usually not necessary to specify. */
  mp4MajorBrand?: string;
  /**
   * Specify the ID or ARN of the AWS KMS key used to sign the C2PA manifest in your MP4 output.
   * Provide a valid KMS key ARN. Note that your MediaConvert service role must allow access to this
   * key.
   */
  signingKmsKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mp4SettingsSchema: Schema<Mp4Settings> = s.object<Mp4Settings>(
  {
    audioDuration: s.optional(s.lazy(() => audioDurationSchema)),
    c2PaManifest: s.optional(s.lazy(() => c2PaManifestSchema)),
    certificateSecret: s.optional(s.string()),
    cslgAtom: s.optional(s.lazy(() => cslgAtomSchema)),
    cttsVersion: s.optional(s.int()),
    freeSpaceBox: s.optional(s.lazy(() => freeSpaceBoxSchema)),
    moovPlacement: s.optional(s.lazy(() => moovPlacementSchema)),
    mp4MajorBrand: s.optional(s.string()),
    signingKmsKey: s.optional(s.string()),
    _keysMap: {
      audioDuration: "AudioDuration",
      c2PaManifest: "C2paManifest",
      certificateSecret: "CertificateSecret",
      cslgAtom: "CslgAtom",
      cttsVersion: "CttsVersion",
      freeSpaceBox: "FreeSpaceBox",
      moovPlacement: "MoovPlacement",
      mp4MajorBrand: "Mp4MajorBrand",
      signingKmsKey: "SigningKmsKey",
    },
  },
  { additionalProperties: s.json() },
);
