import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputColorSpaceSchema, type InputColorSpace } from "./input-color-space.js";
import { outputColorSpaceSchema, type OutputColorSpace } from "./output-color-space.js";

export type ColorConversion3DlutSetting = {
  /**
   * Specify the input file S3, HTTP, or HTTPS URL for your 3D LUT .cube file. Note that
   * MediaConvert accepts 3D LUT files up to 8MB in size.
   */
  fileInput?: string;
  /** Specify which inputs use this 3D LUT, according to their color space. */
  inputColorSpace?: InputColorSpace;
  /**
   * Specify which inputs use this 3D LUT, according to their luminance. To apply this 3D LUT to
   * HDR10 or P3D65 (HDR) inputs with a specific mastering luminance: Enter an integer from 0 to
   * 2147483647, corresponding to the input's Maximum luminance value. To apply this 3D LUT to any
   * input regardless of its luminance: Leave blank, or enter 0.
   */
  inputMasteringLuminance?: number;
  /** Specify which outputs use this 3D LUT, according to their color space. */
  outputColorSpace?: OutputColorSpace;
  /**
   * Specify which outputs use this 3D LUT, according to their luminance. To apply this 3D LUT to
   * HDR10 or P3D65 (HDR) outputs with a specific luminance: Enter an integer from 0 to 2147483647,
   * corresponding to the output's luminance. To apply this 3D LUT to any output regardless of its
   * luminance: Leave blank, or enter 0.
   */
  outputMasteringLuminance?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorConversion3DlutSettingSchema: Schema<ColorConversion3DlutSetting> =
  s.object<ColorConversion3DlutSetting>(
    {
      fileInput: s.optional(s.string()),
      inputColorSpace: s.optional(s.lazy(() => inputColorSpaceSchema)),
      inputMasteringLuminance: s.optional(s.int()),
      outputColorSpace: s.optional(s.lazy(() => outputColorSpaceSchema)),
      outputMasteringLuminance: s.optional(s.int()),
      _keysMap: {
        fileInput: "FileInput",
        inputColorSpace: "InputColorSpace",
        inputMasteringLuminance: "InputMasteringLuminance",
        outputColorSpace: "OutputColorSpace",
        outputMasteringLuminance: "OutputMasteringLuminance",
      },
    },
    { additionalProperties: s.json() },
  );
