import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cmfcSettingsSchema, type CmfcSettings } from "./cmfc-settings.js";
import {
  containerContainerSettingsSchema,
  type ContainerContainerSettings,
} from "./container-container-settings.js";
import { f4VSettingsSchema, type F4VSettings } from "./f4-vsettings.js";
import { m2TsSettingsSchema, type M2TsSettings } from "./m2-ts-settings.js";
import { m3U8SettingsSchema, type M3U8Settings } from "./m3-u8-settings.js";
import { movSettingsSchema, type MovSettings } from "./mov-settings.js";
import { mp4SettingsSchema, type Mp4Settings } from "./mp4-settings.js";
import { mpdSettingsSchema, type MpdSettings } from "./mpd-settings.js";
import { mxfSettingsSchema, type MxfSettings } from "./mxf-settings.js";

export type ContainerSettingsAwsElementalMediaConvertOperationsApi = {
  cmfcSettings?: CmfcSettings;
  /**
   * Container for this output. Some containers require a container settings object. If not
   * specified, the default object will be created.
   */
  container?: ContainerContainerSettings;
  f4VSettings?: F4VSettings;
  m2TsSettings?: M2TsSettings;
  m3U8Settings?: M3U8Settings;
  movSettings?: MovSettings;
  mp4Settings?: Mp4Settings;
  mpdSettings?: MpdSettings;
  mxfSettings?: MxfSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerSettingsAwsElementalMediaConvertOperationsApiSchema: Schema<ContainerSettingsAwsElementalMediaConvertOperationsApi> =
  s.object<ContainerSettingsAwsElementalMediaConvertOperationsApi>(
    {
      cmfcSettings: s.optional(s.lazy(() => cmfcSettingsSchema)),
      container: s.optional(s.lazy(() => containerContainerSettingsSchema)),
      f4VSettings: s.optional(s.lazy(() => f4VSettingsSchema)),
      m2TsSettings: s.optional(s.lazy(() => m2TsSettingsSchema)),
      m3U8Settings: s.optional(s.lazy(() => m3U8SettingsSchema)),
      movSettings: s.optional(s.lazy(() => movSettingsSchema)),
      mp4Settings: s.optional(s.lazy(() => mp4SettingsSchema)),
      mpdSettings: s.optional(s.lazy(() => mpdSettingsSchema)),
      mxfSettings: s.optional(s.lazy(() => mxfSettingsSchema)),
      _keysMap: {
        cmfcSettings: "CmfcSettings",
        container: "Container",
        f4VSettings: "F4vSettings",
        m2TsSettings: "M2tsSettings",
        m3U8Settings: "M3u8Settings",
        movSettings: "MovSettings",
        mp4Settings: "Mp4Settings",
        mpdSettings: "MpdSettings",
        mxfSettings: "MxfSettings",
      },
    },
    { additionalProperties: s.json() },
  );
