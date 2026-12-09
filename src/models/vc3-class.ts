import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together
 * with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height
 * and width), determine your output bitrate. For example, say that your video resolution is
 * 1920x1080 and your framerate is 29.97. Then Class 145 gives you an output with a bitrate of
 * approximately 145 Mbps and Class 220 gives you and output with a bitrate of approximately 220
 * Mbps. VC3 class also specifies the color bit depth of your output.
 */
export const Vc3Class = {
  Class1458Bit: "CLASS_145_8BIT",
  Class2208Bit: "CLASS_220_8BIT",
  Class22010Bit: "CLASS_220_10BIT",
} as const;
export type Vc3Class = (typeof Vc3Class)[keyof typeof Vc3Class] | (string & {});

export const vc3ClassSchema: EnumSchema<Vc3Class> = s.enumOf<Vc3Class>(Vc3Class);
