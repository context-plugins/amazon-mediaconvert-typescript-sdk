import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optionally remove any tts:rubyReserve attributes present in your input, that do not have a
 * tts:ruby attribute in the same element, from your output. Use if your vertical Japanese output
 * captions have alignment issues. To remove ruby reserve attributes when present: Choose Enabled.
 * To not remove any ruby reserve attributes: Keep the default value, Disabled.
 */
export const RemoveRubyReserveAttributes = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type RemoveRubyReserveAttributes =
  | (typeof RemoveRubyReserveAttributes)[keyof typeof RemoveRubyReserveAttributes]
  | (string & {});

export const removeRubyReserveAttributesSchema: EnumSchema<RemoveRubyReserveAttributes> =
  s.enumOf<RemoveRubyReserveAttributes>(RemoveRubyReserveAttributes);
