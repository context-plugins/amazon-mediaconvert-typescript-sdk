import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessibilityCaptionHintsSchema,
  type AccessibilityCaptionHints,
} from "./accessibility-caption-hints.js";
import { audioDurationSchema, type AudioDuration } from "./audio-duration.js";
import { c2PaManifestSchema, type C2PaManifest } from "./c2-pa-manifest.js";
import { captionContainerTypeSchema, type CaptionContainerType } from "./caption-container-type.js";
import { klvMetadataSchema, type KlvMetadata } from "./klv-metadata.js";
import {
  manifestMetadataSignalingSchema,
  type ManifestMetadataSignaling,
} from "./manifest-metadata-signaling.js";
import { scte35EsamSchema, type Scte35Esam } from "./scte35-esam.js";
import { scte35SourceSchema, type Scte35Source } from "./scte35-source.js";
import { timedMetadataBoxVersionSchema, type TimedMetadataBoxVersion } from "./timed-metadata-box-version.js";
import { timedMetadataSchema, type TimedMetadata } from "./timed-metadata.js";

export type MpdSettings = {
  /**
   * Optional. Choose Include to have MediaConvert mark up your DASH manifest with elements for
   * embedded 608 captions. This markup isn't generally required, but some video players require it
   * to discover and play embedded 608 captions. Keep the default value, Exclude, to leave these
   * elements out. When you enable this setting, this is the markup that MediaConvert includes in
   * your manifest:
   */
  accessibilityCaptionHints?: AccessibilityCaptionHints;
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
   * Use this setting only in DASH output groups that include sidecar TTML, IMSC or WEBVTT captions.
   * You specify sidecar captions in a separate output from your audio and video. Choose Raw for
   * captions in a single XML file in a raw container. Choose Fragmented MPEG-4 for captions in XML
   * format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from
   * your video and audio fragmented MP4 files.
   */
  captionContainerType?: CaptionContainerType;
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

export const mpdSettingsSchema: Schema<MpdSettings> = s.object<MpdSettings>(
  {
    accessibilityCaptionHints: s.optional(s.lazy(() => accessibilityCaptionHintsSchema)),
    audioDuration: s.optional(s.lazy(() => audioDurationSchema)),
    c2PaManifest: s.optional(s.lazy(() => c2PaManifestSchema)),
    captionContainerType: s.optional(s.lazy(() => captionContainerTypeSchema)),
    certificateSecret: s.optional(s.string()),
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
      accessibilityCaptionHints: "AccessibilityCaptionHints",
      audioDuration: "AudioDuration",
      c2PaManifest: "C2paManifest",
      captionContainerType: "CaptionContainerType",
      certificateSecret: "CertificateSecret",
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
