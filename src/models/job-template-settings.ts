import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availBlankingSchema, type AvailBlanking } from "./avail-blanking.js";
import {
  colorConversion3DlutSettingSchema,
  type ColorConversion3DlutSetting,
} from "./color-conversion3-dlut-setting.js";
import { esamSettingsSchema, type EsamSettings } from "./esam-settings.js";
import { extendedDataServicesSchema, type ExtendedDataServices } from "./extended-data-services.js";
import { inputTemplateSchema, type InputTemplate } from "./input-template.js";
import { kantarWatermarkSettingsSchema, type KantarWatermarkSettings } from "./kantar-watermark-settings.js";
import { motionImageInserterSchema, type MotionImageInserter } from "./motion-image-inserter.js";
import { nielsenConfigurationSchema, type NielsenConfiguration } from "./nielsen-configuration.js";
import {
  nielsenNonLinearWatermarkSettingsSchema,
  type NielsenNonLinearWatermarkSettings,
} from "./nielsen-non-linear-watermark-settings.js";
import { outputGroupSchema, type OutputGroup } from "./output-group.js";
import { timecodeConfigSchema, type TimecodeConfig } from "./timecode-config.js";
import { timedMetadataInsertionSchema, type TimedMetadataInsertion } from "./timed-metadata-insertion.js";

export type JobTemplateSettings = {
  /** When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. */
  adAvailOffset?: number;
  availBlanking?: AvailBlanking;
  /**
   * Use 3D LUTs to specify custom color mapping behavior when you convert from one color space into
   * another. You can include up to 8 different 3D LUTs. For more information, see:
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/3d-luts.html
   */
  colorConversion3DlutSettings?: ColorConversion3DlutSetting[];
  esam?: EsamSettings;
  extendedDataServices?: ExtendedDataServices;
  /**
   * Specify the input that MediaConvert references for your default output settings. MediaConvert
   * uses this input's Resolution, Frame rate, and Pixel aspect ratio for all outputs that you don't
   * manually specify different output settings for. Enabling this setting will disable "Follow
   * source" for all other inputs. If MediaConvert cannot follow your source, for example if you
   * specify an audio-only input, MediaConvert uses the first followable input instead. In your JSON
   * job specification, enter an integer from 1 to 150 corresponding to the order of your inputs.
   */
  followSource?: number;
  /**
   * Use Inputs to define the source file used in the transcode job. There can only be one input in
   * a job template. Using the API, you can include multiple inputs when referencing a job template.
   */
  inputs?: InputTemplate[];
  kantarWatermark?: KantarWatermarkSettings;
  motionImageInserter?: MotionImageInserter;
  /**
   * Array of motion image inserters for overlaying multiple independent motion graphics.
   * Compositing order follows array index. Mutually exclusive with motionImageInserter.
   */
  motionImageInserters?: MotionImageInserter[];
  nielsenConfiguration?: NielsenConfiguration;
  nielsenNonLinearWatermark?: NielsenNonLinearWatermarkSettings;
  /**
   * Contains one group of settings for each set of outputs that share a common package type. All
   * unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single
   * output group as well. Required in is a group of settings that apply to the whole group. This
   * required object depends on the value you set for Type. Type, settings object pairs are as
   * follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings *
   * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings
   * * CMAF_GROUP_SETTINGS, CmafGroupSettings
   */
  outputGroups?: OutputGroup[];
  timecodeConfig?: TimecodeConfig;
  timedMetadataInsertion?: TimedMetadataInsertion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplateSettingsSchema: Schema<JobTemplateSettings> = s.object<JobTemplateSettings>(
  {
    adAvailOffset: s.optional(s.int()),
    availBlanking: s.optional(s.lazy(() => availBlankingSchema)),
    colorConversion3DlutSettings: s.optional(s.array(s.lazy(() => colorConversion3DlutSettingSchema))),
    esam: s.optional(s.lazy(() => esamSettingsSchema)),
    extendedDataServices: s.optional(s.lazy(() => extendedDataServicesSchema)),
    followSource: s.optional(s.int()),
    inputs: s.optional(s.array(s.lazy(() => inputTemplateSchema))),
    kantarWatermark: s.optional(s.lazy(() => kantarWatermarkSettingsSchema)),
    motionImageInserter: s.optional(s.lazy(() => motionImageInserterSchema)),
    motionImageInserters: s.optional(s.array(s.lazy(() => motionImageInserterSchema))),
    nielsenConfiguration: s.optional(s.lazy(() => nielsenConfigurationSchema)),
    nielsenNonLinearWatermark: s.optional(s.lazy(() => nielsenNonLinearWatermarkSettingsSchema)),
    outputGroups: s.optional(s.array(s.lazy(() => outputGroupSchema))),
    timecodeConfig: s.optional(s.lazy(() => timecodeConfigSchema)),
    timedMetadataInsertion: s.optional(s.lazy(() => timedMetadataInsertionSchema)),
    _keysMap: {
      adAvailOffset: "AdAvailOffset",
      availBlanking: "AvailBlanking",
      colorConversion3DlutSettings: "ColorConversion3DLUTSettings",
      esam: "Esam",
      extendedDataServices: "ExtendedDataServices",
      followSource: "FollowSource",
      inputs: "Inputs",
      kantarWatermark: "KantarWatermark",
      motionImageInserter: "MotionImageInserter",
      motionImageInserters: "MotionImageInserters",
      nielsenConfiguration: "NielsenConfiguration",
      nielsenNonLinearWatermark: "NielsenNonLinearWatermark",
      outputGroups: "OutputGroups",
      timecodeConfig: "TimecodeConfig",
      timedMetadataInsertion: "TimedMetadataInsertion",
    },
  },
  { additionalProperties: s.json() },
);
