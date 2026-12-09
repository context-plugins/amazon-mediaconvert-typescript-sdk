import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame
 * timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back
 * to non-drop-frame. This setting is enabled by default when Timecode insertion or Timecode track
 * is enabled.
 */
export const DropFrameTimecode = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type DropFrameTimecode = (typeof DropFrameTimecode)[keyof typeof DropFrameTimecode] | (string & {});

export const dropFrameTimecodeSchema: EnumSchema<DropFrameTimecode> =
  s.enumOf<DropFrameTimecode>(DropFrameTimecode);
