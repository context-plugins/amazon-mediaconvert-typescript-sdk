import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows
 * for offline Apple HLS FairPlay content protection.
 */
export const OfflineEncrypted = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OfflineEncrypted = (typeof OfflineEncrypted)[keyof typeof OfflineEncrypted] | (string & {});

export const offlineEncryptedSchema: EnumSchema<OfflineEncrypted> =
  s.enumOf<OfflineEncrypted>(OfflineEncrypted);
