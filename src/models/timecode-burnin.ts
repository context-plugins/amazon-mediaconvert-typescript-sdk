import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSchema, type Position } from "./position.js";

export type TimecodeBurnin = {
  /**
   * Use Font size to set the font size of any burned-in timecode. Valid values are 10, 16, 32, 48.
   */
  fontSize?: number;
  /**
   * Use Position under Timecode burn-in to specify the location the burned-in timecode on output
   * video.
   */
  position?: Position;
  /**
   * Use Prefix to place ASCII characters before any burned-in timecode. For example, a prefix of
   * "EZ-" will result in the timecode "EZ-00:00:00:00". Provide either the characters themselves or
   * the ASCII code equivalents. The supported range of characters is 0x20 through 0x7e. This
   * includes letters, numbers, and all special characters represented on a standard English
   * keyboard.
   */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timecodeBurninSchema: Schema<TimecodeBurnin> = s.object<TimecodeBurnin>(
  {
    fontSize: s.optional(s.int()),
    position: s.optional(s.lazy(() => positionSchema)),
    prefix: s.optional(s.string()),
    _keysMap: {
      fontSize: "FontSize",
      position: "Position",
      prefix: "Prefix",
    },
  },
  { additionalProperties: s.json() },
);
