import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether segments should be placed in subdirectories. */
export const DirectoryStructure = {
  SingleDirectory: "SINGLE_DIRECTORY",
  SubdirectoryPerStream: "SUBDIRECTORY_PER_STREAM",
} as const;
export type DirectoryStructure = (typeof DirectoryStructure)[keyof typeof DirectoryStructure] | (string & {});

export const directoryStructureSchema: EnumSchema<DirectoryStructure> =
  s.enumOf<DirectoryStructure>(DirectoryStructure);
