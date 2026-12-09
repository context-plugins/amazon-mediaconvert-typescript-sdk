import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spekeKeyProviderSchema, type SpekeKeyProvider } from "./speke-key-provider.js";

export type MsSmoothEncryptionSettings = {
  spekeKeyProvider?: SpekeKeyProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const msSmoothEncryptionSettingsSchema: Schema<MsSmoothEncryptionSettings> =
  s.object<MsSmoothEncryptionSettings>(
    {
      spekeKeyProvider: s.optional(s.lazy(() => spekeKeyProviderSchema)),
      _keysMap: {
        spekeKeyProvider: "SpekeKeyProvider",
      },
    },
    { additionalProperties: s.json() },
  );
