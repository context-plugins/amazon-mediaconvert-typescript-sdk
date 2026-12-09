import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addTextureSchema, type AddTexture } from "./add-texture.js";
import { sharpeningSchema, type Sharpening } from "./sharpening.js";

export type AdvancedInputFilterSettings = {
  /**
   * Add texture and detail to areas of your input video content that were lost after applying the
   * Advanced input filter. To adaptively add texture and reduce softness: Choose Enabled. To not
   * add any texture: Keep the default value, Disabled. We recommend that you choose Disabled for
   * input video content that doesn't have texture, including screen recordings, computer graphics,
   * or cartoons.
   */
  addTexture?: AddTexture;
  /**
   * Optionally specify the amount of sharpening to apply when you use the Advanced input filter.
   * Sharpening adds contrast to the edges of your video content and can reduce softness. To apply
   * no sharpening: Keep the default value, Off. To apply a minimal amount of sharpening choose Low,
   * or for the maximum choose High.
   */
  sharpening?: Sharpening;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedInputFilterSettingsSchema: Schema<AdvancedInputFilterSettings> =
  s.object<AdvancedInputFilterSettings>(
    {
      addTexture: s.optional(s.lazy(() => addTextureSchema)),
      sharpening: s.optional(s.lazy(() => sharpeningSchema)),
      _keysMap: {
        addTexture: "AddTexture",
        sharpening: "Sharpening",
      },
    },
    { additionalProperties: s.json() },
  );
