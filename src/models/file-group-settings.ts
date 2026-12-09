import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSettingsSchema, type DestinationSettings } from "./destination-settings.js";

export type FileGroupSettings = {
  /**
   * Use Destination to specify the S3 output location and the output filename base. Destination
   * accepts format identifiers. If you do not specify the base filename in the URI, the service
   * will use the filename of the input file. If your job has multiple inputs, the service uses the
   * filename of the first input file.
   */
  destination?: string;
  destinationSettings?: DestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileGroupSettingsSchema: Schema<FileGroupSettings> = s.object<FileGroupSettings>(
  {
    destination: s.optional(s.string()),
    destinationSettings: s.optional(s.lazy(() => destinationSettingsSchema)),
    _keysMap: {
      destination: "Destination",
      destinationSettings: "DestinationSettings",
    },
  },
  { additionalProperties: s.json() },
);
