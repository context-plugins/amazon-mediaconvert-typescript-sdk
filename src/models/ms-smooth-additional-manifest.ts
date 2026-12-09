import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MsSmoothAdditionalManifest = {
  /**
   * Specify a name modifier that the service adds to the name of this manifest to make it different
   * from the file names of the other main manifests in the output group. For example, say that the
   * default main manifest for your Microsoft Smooth group is film-name.ismv. If you enter
   * "-no-premium" for this setting, then the file name the service generates for this top-level
   * manifest is film-name-no-premium.ismv.
   */
  manifestNameModifier?: string;
  /** Specify the outputs that you want this additional top-level manifest to reference. */
  selectedOutputs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const msSmoothAdditionalManifestSchema: Schema<MsSmoothAdditionalManifest> =
  s.object<MsSmoothAdditionalManifest>(
    {
      manifestNameModifier: s.optional(s.string()),
      selectedOutputs: s.optional(s.array(s.string())),
      _keysMap: {
        manifestNameModifier: "ManifestNameModifier",
        selectedOutputs: "SelectedOutputs",
      },
    },
    { additionalProperties: s.json() },
  );
