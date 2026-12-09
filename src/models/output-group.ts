import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedEncodingSettingsSchema,
  type AutomatedEncodingSettings,
} from "./automated-encoding-settings.js";
import { outputGroupSettingsSchema, type OutputGroupSettings } from "./output-group-settings.js";
import { outputSchema, type Output } from "./output.js";

export type OutputGroup = {
  automatedEncodingSettings?: AutomatedEncodingSettings;
  /**
   * Use Custom Group Name to specify a name for the output group. This value is displayed on the
   * console and can make your job settings JSON more human-readable. It does not affect your
   * outputs. Use up to twelve characters that are either letters, numbers, spaces, or underscores.
   */
  customName?: string;
  /** Name of the output group */
  name?: string;
  outputGroupSettings?: OutputGroupSettings;
  /** This object holds groups of encoding settings, one group of settings per output. */
  outputs?: Output[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputGroupSchema: Schema<OutputGroup> = s.object<OutputGroup>(
  {
    automatedEncodingSettings: s.optional(s.lazy(() => automatedEncodingSettingsSchema)),
    customName: s.optional(s.string()),
    name: s.optional(s.string()),
    outputGroupSettings: s.optional(s.lazy(() => outputGroupSettingsSchema)),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    _keysMap: {
      automatedEncodingSettings: "AutomatedEncodingSettings",
      customName: "CustomName",
      name: "Name",
      outputGroupSettings: "OutputGroupSettings",
      outputs: "Outputs",
    },
  },
  { additionalProperties: s.json() },
);
