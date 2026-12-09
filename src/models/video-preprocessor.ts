import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorCorrectorSchema, type ColorCorrector } from "./color-corrector.js";
import { deinterlacerSchema, type Deinterlacer } from "./deinterlacer.js";
import { dolbyVisionSchema, type DolbyVision } from "./dolby-vision.js";
import { durationControlSchema, type DurationControl } from "./duration-control.js";
import { hdr10PlusSchema, type Hdr10Plus } from "./hdr10-plus.js";
import { imageInserterSchema, type ImageInserter } from "./image-inserter.js";
import { noiseReducerSchema, type NoiseReducer } from "./noise-reducer.js";
import { partnerWatermarkingSchema, type PartnerWatermarking } from "./partner-watermarking.js";
import { timecodeBurninSchema, type TimecodeBurnin } from "./timecode-burnin.js";

export type VideoPreprocessor = {
  colorCorrector?: ColorCorrector;
  deinterlacer?: Deinterlacer;
  dolbyVision?: DolbyVision;
  durationControl?: DurationControl;
  hdr10Plus?: Hdr10Plus;
  imageInserter?: ImageInserter;
  noiseReducer?: NoiseReducer;
  partnerWatermarking?: PartnerWatermarking;
  timecodeBurnin?: TimecodeBurnin;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoPreprocessorSchema: Schema<VideoPreprocessor> = s.object<VideoPreprocessor>(
  {
    colorCorrector: s.optional(s.lazy(() => colorCorrectorSchema)),
    deinterlacer: s.optional(s.lazy(() => deinterlacerSchema)),
    dolbyVision: s.optional(s.lazy(() => dolbyVisionSchema)),
    durationControl: s.optional(s.lazy(() => durationControlSchema)),
    hdr10Plus: s.optional(s.lazy(() => hdr10PlusSchema)),
    imageInserter: s.optional(s.lazy(() => imageInserterSchema)),
    noiseReducer: s.optional(s.lazy(() => noiseReducerSchema)),
    partnerWatermarking: s.optional(s.lazy(() => partnerWatermarkingSchema)),
    timecodeBurnin: s.optional(s.lazy(() => timecodeBurninSchema)),
    _keysMap: {
      colorCorrector: "ColorCorrector",
      deinterlacer: "Deinterlacer",
      dolbyVision: "DolbyVision",
      durationControl: "DurationControl",
      hdr10Plus: "Hdr10Plus",
      imageInserter: "ImageInserter",
      noiseReducer: "NoiseReducer",
      partnerWatermarking: "PartnerWatermarking",
      timecodeBurnin: "TimecodeBurnin",
    },
  },
  { additionalProperties: s.json() },
);
