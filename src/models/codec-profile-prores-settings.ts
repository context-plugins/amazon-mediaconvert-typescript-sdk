import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Use Profile to specify the type of Apple ProRes codec to use for this output. */
export const CodecProfileProresSettings = {
  AppleProres422: "APPLE_PRORES_422",
  AppleProres422Hq: "APPLE_PRORES_422_HQ",
  AppleProres422Lt: "APPLE_PRORES_422_LT",
  AppleProres422Proxy: "APPLE_PRORES_422_PROXY",
  AppleProres4444: "APPLE_PRORES_4444",
  AppleProres4444Xq: "APPLE_PRORES_4444_XQ",
} as const;
export type CodecProfileProresSettings =
  | (typeof CodecProfileProresSettings)[keyof typeof CodecProfileProresSettings]
  | (string & {});

export const codecProfileProresSettingsSchema: EnumSchema<CodecProfileProresSettings> =
  s.enumOf<CodecProfileProresSettings>(CodecProfileProresSettings);
