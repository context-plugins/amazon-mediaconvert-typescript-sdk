import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use Rotate to specify how the service rotates your video. You can choose automatic rotation or
 * specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your
 * input video container is .mov or .mp4 and your input has rotation metadata, you can choose
 * Automatic to have the service rotate your video according to the rotation specified in the
 * metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation
 * metadata specifies any other rotation, the service will default to no rotation. By default, the
 * service does no rotation, even if your
 */
export const Rotate = {
  Degree0: "DEGREE_0",
  Degrees90: "DEGREES_90",
  Degrees180: "DEGREES_180",
  Degrees270: "DEGREES_270",
  Auto: "AUTO",
} as const;
export type Rotate = (typeof Rotate)[keyof typeof Rotate] | (string & {});

export const rotateSchema: EnumSchema<Rotate> = s.enumOf<Rotate>(Rotate);
