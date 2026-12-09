import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nexGuardFileMarkerSettingsSchema,
  type NexGuardFileMarkerSettings,
} from "./nex-guard-file-marker-settings.js";

export type PartnerWatermarking = {
  nexguardFileMarkerSettings?: NexGuardFileMarkerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnerWatermarkingSchema: Schema<PartnerWatermarking> = s.object<PartnerWatermarking>(
  {
    nexguardFileMarkerSettings: s.optional(s.lazy(() => nexGuardFileMarkerSettingsSchema)),
    _keysMap: {
      nexguardFileMarkerSettings: "NexguardFileMarkerSettings",
    },
  },
  { additionalProperties: s.json() },
);
