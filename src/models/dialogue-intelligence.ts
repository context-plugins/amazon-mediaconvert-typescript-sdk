import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis. */
export const DialogueIntelligence = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DialogueIntelligence =
  | (typeof DialogueIntelligence)[keyof typeof DialogueIntelligence]
  | (string & {});

export const dialogueIntelligenceSchema: EnumSchema<DialogueIntelligence> =
  s.enumOf<DialogueIntelligence>(DialogueIntelligence);
