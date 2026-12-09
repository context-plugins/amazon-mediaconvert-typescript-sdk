import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  playbackDeviceCompatibilitySchema,
  type PlaybackDeviceCompatibility,
} from "./playback-device-compatibility.js";
import { spekeKeyProviderSchema, type SpekeKeyProvider } from "./speke-key-provider.js";

export type DashIsoEncryptionSettings = {
  /**
   * This setting can improve the compatibility of your output with video players on obsolete
   * devices. It applies only to DASH outputs with DRM encryption. Choose Unencrypted SEI only to
   * correct problems with playback on older H.264 devices. Choose CENC v1 unencrypted headers to
   * leave NAL unit headers and slice headers unencrypted for H.265 outputs, improving compatibility
   * with strict HEVC decoders. Otherwise, keep the default setting CENC v1.
   */
  playbackDeviceCompatibility?: PlaybackDeviceCompatibility;
  spekeKeyProvider?: SpekeKeyProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashIsoEncryptionSettingsSchema: Schema<DashIsoEncryptionSettings> =
  s.object<DashIsoEncryptionSettings>(
    {
      playbackDeviceCompatibility: s.optional(s.lazy(() => playbackDeviceCompatibilitySchema)),
      spekeKeyProvider: s.optional(s.lazy(() => spekeKeyProviderSchema)),
      _keysMap: {
        playbackDeviceCompatibility: "PlaybackDeviceCompatibility",
        spekeKeyProvider: "SpekeKeyProvider",
      },
    },
    { additionalProperties: s.json() },
  );
