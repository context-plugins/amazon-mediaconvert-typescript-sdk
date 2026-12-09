import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF) */
export const TypeOutputGroupSettings = {
  HlsGroupSettings: "HLS_GROUP_SETTINGS",
  DashIsoGroupSettings: "DASH_ISO_GROUP_SETTINGS",
  FileGroupSettings: "FILE_GROUP_SETTINGS",
  MsSmoothGroupSettings: "MS_SMOOTH_GROUP_SETTINGS",
  CmafGroupSettings: "CMAF_GROUP_SETTINGS",
} as const;
export type TypeOutputGroupSettings =
  | (typeof TypeOutputGroupSettings)[keyof typeof TypeOutputGroupSettings]
  | (string & {});

export const typeOutputGroupSettingsSchema: EnumSchema<TypeOutputGroupSettings> =
  s.enumOf<TypeOutputGroupSettings>(TypeOutputGroupSettings);
