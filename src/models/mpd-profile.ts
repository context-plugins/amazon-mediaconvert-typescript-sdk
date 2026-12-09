import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether your DASH profile is on-demand or main. When you choose Main profile, the service
 * signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose
 * On-demand, the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you
 * choose On-demand, you must also set the output group setting Segment control to Single file.
 */
export const MpdProfile = {
  MainProfile: "MAIN_PROFILE",
  OnDemandProfile: "ON_DEMAND_PROFILE",
} as const;
export type MpdProfile = (typeof MpdProfile)[keyof typeof MpdProfile] | (string & {});

export const mpdProfileSchema: EnumSchema<MpdProfile> = s.enumOf<MpdProfile>(MpdProfile);
