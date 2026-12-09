import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insertableImageSchema, type InsertableImage } from "./insertable-image.js";

export type ImageInserter = {
  /**
   * Specify the images that you want to overlay on your video. The images must be PNG or TGA files.
   */
  insertableImages?: InsertableImage[];
  /**
   * Specify the reference white level, in nits, for all of your image inserter images. Use to
   * correct brightness levels within HDR10 outputs. For 1,000 nit peak brightness displays, we
   * recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave
   * blank to use the default value of 100, or specify an integer from 100 to 1000.
   */
  sdrReferenceWhiteLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageInserterSchema: Schema<ImageInserter> = s.object<ImageInserter>(
  {
    insertableImages: s.optional(s.array(s.lazy(() => insertableImageSchema))),
    sdrReferenceWhiteLevel: s.optional(s.int()),
    _keysMap: {
      insertableImages: "InsertableImages",
      sdrReferenceWhiteLevel: "SdrReferenceWhiteLevel",
    },
  },
  { additionalProperties: s.json() },
);
