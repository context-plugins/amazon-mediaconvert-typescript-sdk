import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accelerationSettingsSchema, type AccelerationSettings } from "./acceleration-settings.js";
import {
  elementalInferenceSettingsSchema,
  type ElementalInferenceSettings,
} from "./elemental-inference-settings.js";
import { hopDestinationSchema, type HopDestination } from "./hop-destination.js";
import { jobTemplateSettingsSchema, type JobTemplateSettings } from "./job-template-settings.js";
import { statusUpdateIntervalSchema, type StatusUpdateInterval } from "./status-update-interval.js";

export type JobTemplates2017829RequestUpdateJobTemplate = {
  accelerationSettings?: AccelerationSettings;
  /** The new category for the job template, if you are changing it. */
  category?: string;
  /** The new description for the job template, if you are changing it. */
  description?: string;
  elementalInferenceSettings?: ElementalInferenceSettings;
  /** Optional list of hop destinations. */
  hopDestinations?: HopDestination[];
  /**
   * Specify the relative priority for this job. In any given queue, the service begins processing
   * the job with the highest value first. When more than one job has the same priority, the service
   * begins processing the job that you submitted first. If you don't specify a priority, the
   * service uses the default value 0.
   */
  priority?: number;
  /** The new queue for the job template, if you are changing it. */
  queue?: string;
  settings?: JobTemplateSettings;
  /**
   * Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the
   * interval, in seconds, between status updates. MediaConvert sends an update at this interval
   * from the time the service begins processing your job to the time it completes the transcode or
   * encounters an error.
   */
  statusUpdateInterval?: StatusUpdateInterval;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplates2017829RequestUpdateJobTemplateSchema: Schema<JobTemplates2017829RequestUpdateJobTemplate> =
  s.object<JobTemplates2017829RequestUpdateJobTemplate>(
    {
      accelerationSettings: s.optional(s.lazy(() => accelerationSettingsSchema)),
      category: s.optional(s.string()),
      description: s.optional(s.string()),
      elementalInferenceSettings: s.optional(s.lazy(() => elementalInferenceSettingsSchema)),
      hopDestinations: s.optional(s.array(s.lazy(() => hopDestinationSchema))),
      priority: s.optional(s.int()),
      queue: s.optional(s.string()),
      settings: s.optional(s.lazy(() => jobTemplateSettingsSchema)),
      statusUpdateInterval: s.optional(s.lazy(() => statusUpdateIntervalSchema)),
      _keysMap: {
        accelerationSettings: "AccelerationSettings",
        category: "Category",
        description: "Description",
        elementalInferenceSettings: "ElementalInferenceSettings",
        hopDestinations: "HopDestinations",
        priority: "Priority",
        queue: "Queue",
        settings: "Settings",
        statusUpdateInterval: "StatusUpdateInterval",
      },
    },
    { additionalProperties: s.json() },
  );
