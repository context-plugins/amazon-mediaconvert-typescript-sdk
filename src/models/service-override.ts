import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceOverride = {
  /** Details about the service override that MediaConvert has applied. */
  message?: string;
  /** The name of the setting that MediaConvert has applied an override to. */
  name?: string;
  /** The current value of the service override that MediaConvert has applied. */
  overrideValue?: string;
  /**
   * The value of the setting that you configured, prior to any overrides that MediaConvert has
   * applied.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceOverrideSchema: Schema<ServiceOverride> = s.object<ServiceOverride>(
  {
    message: s.optional(s.string()),
    name: s.optional(s.string()),
    overrideValue: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      message: "Message",
      name: "Name",
      overrideValue: "OverrideValue",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
