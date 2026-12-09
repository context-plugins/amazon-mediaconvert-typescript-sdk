import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the QuickTime audio channel layout tags for the audio channels in this audio track. Enter
 * channel layout tags in the same order as your output's audio channel order. For example, if your
 * output audio track has a left and a right channel, enter Left (L) for the first channel and Right
 * (R) for the second. If your output has multiple single-channel audio tracks, enter a single
 * channel layout tag for each track.
 */
export const ChannelTag = {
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
export type ChannelTag = (typeof ChannelTag)[keyof typeof ChannelTag] | (string & {});

export const channelTagSchema: EnumSchema<ChannelTag> = s.enumOf<ChannelTag>(ChannelTag);
