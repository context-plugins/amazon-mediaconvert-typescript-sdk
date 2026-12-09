import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Position under Timecode burn-in to specify the location the burned-in timecode on output
 * video.
 */
export const Position = {
  TopCenter: "TOP_CENTER",
  TopLeft: "TOP_LEFT",
  TopRight: "TOP_RIGHT",
  MiddleLeft: "MIDDLE_LEFT",
  MiddleCenter: "MIDDLE_CENTER",
  MiddleRight: "MIDDLE_RIGHT",
  BottomLeft: "BOTTOM_LEFT",
  BottomCenter: "BOTTOM_CENTER",
  BottomRight: "BOTTOM_RIGHT",
} as const;
export type Position = (typeof Position)[keyof typeof Position] | (string & {});

export const positionSchema: EnumSchema<Position> = s.enumOf<Position>(Position);
