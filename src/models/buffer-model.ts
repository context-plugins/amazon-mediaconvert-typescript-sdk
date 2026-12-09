import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex
 * buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be
 * able to play back the stream without interruptions.
 */
export const BufferModel = {
  Multiplex: "MULTIPLEX",
  None: "NONE",
} as const;
export type BufferModel = (typeof BufferModel)[keyof typeof BufferModel] | (string & {});

export const bufferModelSchema: EnumSchema<BufferModel> = s.enumOf<BufferModel>(BufferModel);
