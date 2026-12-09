import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDurationSchema, type AudioDuration } from "./audio-duration.js";
import { audioTrackTypeSchema, type AudioTrackType } from "./audio-track-type.js";
import { c2PaManifestSchema, type C2PaManifest } from "./c2-pa-manifest.js";
import {
  descriptiveVideoServiceFlagSchema,
  type DescriptiveVideoServiceFlag,
} from "./descriptive-video-service-flag.js";
import { iFrameOnlyManifestSchema, type IFrameOnlyManifest } from "./iframe-only-manifest.js";
import { klvMetadataSchema, type KlvMetadata } from "./klv-metadata.js";
import {
  manifestMetadataSignalingSchema,
  type ManifestMetadataSignaling,
} from "./manifest-metadata-signaling.js";
import { scte35EsamSchema, type Scte35Esam } from "./scte35-esam.js";
import { scte35SourceSchema, type Scte35Source } from "./scte35-source.js";
import { timedMetadataBoxVersionSchema, type TimedMetadataBoxVersion } from "./timed-metadata-box-version.js";
import { timedMetadataSchema, type TimedMetadata } from "./timed-metadata.js";

export type CmfcSettings = {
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
   * Specify the audio rendition group for this audio rendition. Specify up to one value for each
   * audio output in your output group. This value appears in your HLS parent manifest in the
   * EXT-X-MEDIA tag of TYPE=AUDIO, as the value for the GROUP-ID attribute. For example, if you
   * specify "audio_aac_1" for Audio group ID, it appears in your manifest like this:
   * #EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio_aac_1". Related setting: To associate the rendition
   * group that this audio track belongs to with a video rendition, include the same value that you
   * provide here for that video output's setting Audio renditi
   */
  audioGroupId?: string;
  /**
   * List the audio rendition groups that you want included with this video rendition. Use a
   * comma-separated list. For example, say you want to include the audio rendition groups that have
   * the audio group IDs "audio_aac_1" and "audio_dolby". Then you would specify this value:
   * "audio_aac_1,audio_dolby". Related setting: The rendition groups that you include in your
   * comma-separated list should all match values that you specify in the setting Audio group ID for
   * audio renditions in the same output group as this video rendition. Default behavior: If you
   * don't specify anything here and for Audio group ID
   */
  audioRenditionSets?: string;
  /**
   * Use this setting to control the values that MediaConvert puts in your HLS parent playlist to
   * control how the client player selects which audio track to play. Choose Audio-only variant
   * stream (AUDIO_ONLY_VARIANT_STREAM) for any variant that you want to prohibit the client from
   * playing with video. This causes MediaConvert to represent the variant as an EXT-X-STREAM-INF in
   * the HLS manifest. The other options for this setting determine the values that MediaConvert
   * writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio
   * variant. For more information about these attri
   */
  audioTrackType?: AudioTrackType;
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
   * Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent
   * manifest. When you choose Flag, MediaConvert includes the parameter
   * CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track.
   * When you keep the default choice, Don't flag, MediaConvert leaves this parameter out. The DVS
   * flag can help with accessibility on Apple devices. For more information, see the Apple
   * documentation.
   */
  descriptiveVideoServiceFlag?: DescriptiveVideoServiceFlag;
  /**
   * Choose Include to have MediaConvert generate an HLS child manifest that lists only the I-frames
   * for this rendition, in addition to your regular manifest for this rendition. You might use this
   * manifest as part of a workflow that creates preview functions for your video. MediaConvert adds
   * both the I-frame only child manifest and the regular child manifest to the parent manifest.
   * When you don't need the I-frame only child manifest, keep the default value Exclude.
   */
  iFrameOnlyManifest?: IFrameOnlyManifest;
  /**
   * To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough.
   * MediaConvert reads KLV metadata present in your input and writes each instance to a separate
   * event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set
   * KLV metadata insertion to None or leave blank.
   */
  klvMetadata?: KlvMetadata;
  /**
   * To add an InbandEventStream element in your output MPD manifest for each type of event message,
   * set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream
   * element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For
   * SCTE35 event messages, the InbandEventStream element schemeIdUri will be
   * "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set
   * Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also
   * set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3
   */
  manifestMetadataSignaling?: ManifestMetadataSignaling;
  /**
   * Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35
   * markers in this output at the insertion points that you specify in an ESAM XML document.
   * Provide the document in the setting SCC XML.
   */
  scte35Esam?: Scte35Esam;
  /**
   * Ignore this setting unless you have SCTE-35 markers in your input video file. Choose
   * Passthrough if you want SCTE-35 markers that appear in your input to also appear in this
   * output. Choose None if you don't want those SCTE-35 markers in this output. When your input is
   * an HLS manifest, choose Manifest cues to pass through CUE markers in your HLS manifest as
   * segment boundaries and SCTE-35 markers in this output at each EXT-X-CUE-OUT splice point in the
   * input manifest.
   */
  scte35Source?: Scte35Source;
  /**
   * Specify the ID or ARN of the AWS KMS key used to sign the C2PA manifest in your MP4 output.
   * Provide a valid KMS key ARN. Note that your MediaConvert service role must allow access to this
   * key.
   */
  signingKmsKey?: string;
  /**
   * To include ID3 metadata in this output: Set ID3 metadata to Passthrough. Specify this ID3
   * metadata in Custom ID3 metadata inserter. MediaConvert writes each instance of ID3 metadata in
   * a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None or
   * leave blank.
   */
  timedMetadata?: TimedMetadata;
  /**
   * Specify the event message box (eMSG) version for ID3 timed metadata in your output. For more
   * information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax. Leave blank to use the default
   * value Version 0. When you specify Version 1, you must also set ID3 metadata to Passthrough.
   */
  timedMetadataBoxVersion?: TimedMetadataBoxVersion;
  /**
   * Specify the event message box (eMSG) scheme ID URI for ID3 timed metadata in your output. For
   * more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the
   * default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID
   * URI, you must also set ID3 metadata to Passthrough.
   */
  timedMetadataSchemeIdUri?: string;
  /**
   * Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more
   * information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value
   * for ID3 Metadata Value, you must also set ID3 metadata to Passthrough.
   */
  timedMetadataValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cmfcSettingsSchema: Schema<CmfcSettings> = s.object<CmfcSettings>(
  {
    audioDuration: s.optional(s.lazy(() => audioDurationSchema)),
    audioGroupId: s.optional(s.string()),
    audioRenditionSets: s.optional(s.string()),
    audioTrackType: s.optional(s.lazy(() => audioTrackTypeSchema)),
    c2PaManifest: s.optional(s.lazy(() => c2PaManifestSchema)),
    certificateSecret: s.optional(s.string()),
    descriptiveVideoServiceFlag: s.optional(s.lazy(() => descriptiveVideoServiceFlagSchema)),
    iFrameOnlyManifest: s.optional(s.lazy(() => iFrameOnlyManifestSchema)),
    klvMetadata: s.optional(s.lazy(() => klvMetadataSchema)),
    manifestMetadataSignaling: s.optional(s.lazy(() => manifestMetadataSignalingSchema)),
    scte35Esam: s.optional(s.lazy(() => scte35EsamSchema)),
    scte35Source: s.optional(s.lazy(() => scte35SourceSchema)),
    signingKmsKey: s.optional(s.string()),
    timedMetadata: s.optional(s.lazy(() => timedMetadataSchema)),
    timedMetadataBoxVersion: s.optional(s.lazy(() => timedMetadataBoxVersionSchema)),
    timedMetadataSchemeIdUri: s.optional(s.string()),
    timedMetadataValue: s.optional(s.string()),
    _keysMap: {
      audioDuration: "AudioDuration",
      audioGroupId: "AudioGroupId",
      audioRenditionSets: "AudioRenditionSets",
      audioTrackType: "AudioTrackType",
      c2PaManifest: "C2paManifest",
      certificateSecret: "CertificateSecret",
      descriptiveVideoServiceFlag: "DescriptiveVideoServiceFlag",
      iFrameOnlyManifest: "IFrameOnlyManifest",
      klvMetadata: "KlvMetadata",
      manifestMetadataSignaling: "ManifestMetadataSignaling",
      scte35Esam: "Scte35Esam",
      scte35Source: "Scte35Source",
      signingKmsKey: "SigningKmsKey",
      timedMetadata: "TimedMetadata",
      timedMetadataBoxVersion: "TimedMetadataBoxVersion",
      timedMetadataSchemeIdUri: "TimedMetadataSchemeIdUri",
      timedMetadataValue: "TimedMetadataValue",
    },
  },
  { additionalProperties: s.json() },
);
