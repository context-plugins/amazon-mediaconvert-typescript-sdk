import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDeduplicationSchema, type AudioDeduplication } from "./audio-deduplication.js";
import { destinationSettingsSchema, type DestinationSettings } from "./destination-settings.js";
import { fragmentLengthControlSchema, type FragmentLengthControl } from "./fragment-length-control.js";
import { manifestEncodingSchema, type ManifestEncoding } from "./manifest-encoding.js";
import {
  msSmoothAdditionalManifestSchema,
  type MsSmoothAdditionalManifest,
} from "./ms-smooth-additional-manifest.js";
import {
  msSmoothEncryptionSettingsSchema,
  type MsSmoothEncryptionSettings,
} from "./ms-smooth-encryption-settings.js";

export type MsSmoothGroupSettings = {
  /**
   * By default, the service creates one .ism Microsoft Smooth Streaming manifest for each Microsoft
   * Smooth Streaming output group in your job. This default manifest references every output in the
   * output group. To create additional manifests that reference a subset of the outputs in the
   * output group, specify a list of them here.
   */
  additionalManifests?: MsSmoothAdditionalManifest[];
  /**
   * COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth
   * output group into a single audio stream.
   */
  audioDeduplication?: AudioDeduplication;
  /**
   * Use Destination to specify the S3 output location and the output filename base. Destination
   * accepts format identifiers. If you do not specify the base filename in the URI, the service
   * will use the filename of the input file. If your job has multiple inputs, the service uses the
   * filename of the first input file.
   */
  destination?: string;
  destinationSettings?: DestinationSettings;
  encryption?: MsSmoothEncryptionSettings;
  /**
   * Specify how you want MediaConvert to determine the fragment length. Choose Exact to have the
   * encoder use the exact length that you specify with the setting Fragment length. This might
   * result in extra I-frames. Choose Multiple of GOP to have the encoder round up the segment
   * lengths to match the next GOP boundary.
   */
  fragmentLength?: number;
  /**
   * Specify how you want MediaConvert to determine the fragment length. Choose Exact to have the
   * encoder use the exact length that you specify with the setting Fragment length. This might
   * result in extra I-frames. Choose Multiple of GOP to have the encoder round up the segment
   * lengths to match the next GOP boundary.
   */
  fragmentLengthControl?: FragmentLengthControl;
  /**
   * Use Manifest encoding to specify the encoding format for the server and client manifest. Valid
   * options are utf8 and utf16.
   */
  manifestEncoding?: ManifestEncoding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const msSmoothGroupSettingsSchema: Schema<MsSmoothGroupSettings> = s.object<MsSmoothGroupSettings>(
  {
    additionalManifests: s.optional(s.array(s.lazy(() => msSmoothAdditionalManifestSchema))),
    audioDeduplication: s.optional(s.lazy(() => audioDeduplicationSchema)),
    destination: s.optional(s.string()),
    destinationSettings: s.optional(s.lazy(() => destinationSettingsSchema)),
    encryption: s.optional(s.lazy(() => msSmoothEncryptionSettingsSchema)),
    fragmentLength: s.optional(s.int()),
    fragmentLengthControl: s.optional(s.lazy(() => fragmentLengthControlSchema)),
    manifestEncoding: s.optional(s.lazy(() => manifestEncodingSchema)),
    _keysMap: {
      additionalManifests: "AdditionalManifests",
      audioDeduplication: "AudioDeduplication",
      destination: "Destination",
      destinationSettings: "DestinationSettings",
      encryption: "Encryption",
      fragmentLength: "FragmentLength",
      fragmentLengthControl: "FragmentLengthControl",
      manifestEncoding: "ManifestEncoding",
    },
  },
  { additionalProperties: s.json() },
);
