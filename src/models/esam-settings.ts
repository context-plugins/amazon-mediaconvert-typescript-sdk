import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  esamManifestConfirmConditionNotificationSchema,
  type EsamManifestConfirmConditionNotification,
} from "./esam-manifest-confirm-condition-notification.js";
import {
  esamSignalProcessingNotificationSchema,
  type EsamSignalProcessingNotification,
} from "./esam-signal-processing-notification.js";

export type EsamSettings = {
  manifestConfirmConditionNotification?: EsamManifestConfirmConditionNotification;
  /**
   * Specifies the stream distance, in milliseconds, between the SCTE 35 messages that the
   * transcoder places and the splice points that they refer to. If the time between the start of
   * the asset and the SCTE-35 message is less than this value, then the transcoder places the
   * SCTE-35 marker at the beginning of the stream.
   */
  responseSignalPreroll?: number;
  signalProcessingNotification?: EsamSignalProcessingNotification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esamSettingsSchema: Schema<EsamSettings> = s.object<EsamSettings>(
  {
    manifestConfirmConditionNotification: s.optional(
      s.lazy(() => esamManifestConfirmConditionNotificationSchema),
    ),
    responseSignalPreroll: s.optional(s.int()),
    signalProcessingNotification: s.optional(s.lazy(() => esamSignalProcessingNotificationSchema)),
    _keysMap: {
      manifestConfirmConditionNotification: "ManifestConfirmConditionNotification",
      responseSignalPreroll: "ResponseSignalPreroll",
      signalProcessingNotification: "SignalProcessingNotification",
    },
  },
  { additionalProperties: s.json() },
);
