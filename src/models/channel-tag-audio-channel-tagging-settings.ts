import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ChannelTagAudioChannelTaggingSettings = {
  L: "L",
  R: "R",
  C: "C",
  Lfe: "LFE",
  Ls: "LS",
  Rs: "RS",
  Lc: "LC",
  Rc: "RC",
  Cs: "CS",
  Lsd: "LSD",
  Rsd: "RSD",
  Tcs: "TCS",
  Vhl: "VHL",
  Vhc: "VHC",
  Vhr: "VHR",
  Tbl: "TBL",
  Tbc: "TBC",
  Tbr: "TBR",
  Rsl: "RSL",
  Rsr: "RSR",
  Lw: "LW",
  Rw: "RW",
  Lfe2: "LFE2",
  Lt: "LT",
  Rt: "RT",
  Hi: "HI",
  Nar: "NAR",
  M: "M",
} as const;
export type ChannelTagAudioChannelTaggingSettings =
  | (typeof ChannelTagAudioChannelTaggingSettings)[keyof typeof ChannelTagAudioChannelTaggingSettings]
  | (string & {});

export const channelTagAudioChannelTaggingSettingsSchema: EnumSchema<ChannelTagAudioChannelTaggingSettings> =
  s.enumOf<ChannelTagAudioChannelTaggingSettings>(ChannelTagAudioChannelTaggingSettings);
