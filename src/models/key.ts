import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify job details to filter for while performing a jobs query. You specify these filters as
 * part of a key-value pair within the JobsQueryFilter array. The following list describes which
 * keys are available and their possible values: * queue - Your Queue's name or ARN. * status - Your
 * job's status. (SUBMITTED | PROGRESSING | COMPLETE | CANCELED | ERROR) * fileInput - Your input
 * file URL, or partial input file name. * jobEngineVersionRequested - The Job engine version that
 * you requested for your job. Valid versions are in a YYYY-MM-DD format. * jobEngineVersionUsed -
 * The Job engine version that
 */
export const Key = {
  Queue: "queue",
  Status: "status",
  FileInput: "fileInput",
  JobEngineVersionRequested: "jobEngineVersionRequested",
  JobEngineVersionUsed: "jobEngineVersionUsed",
  AudioCodec: "audioCodec",
  VideoCodec: "videoCodec",
  ErrorCode: "errorCode",
} as const;
export type Key = (typeof Key)[keyof typeof Key] | (string & {});

export const keySchema: EnumSchema<Key> = s.enumOf<Key>(Key);
