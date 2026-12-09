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

export type JobTemplates2017829Request = {
  accelerationSettings?: AccelerationSettings;
  /** Optional. A category for the job template you are creating */
  category?: string;
  /** Optional. A description of the job template you are creating. */
  description?: string;
  elementalInferenceSettings?: ElementalInferenceSettings;
  /**
   * Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you
   * submit your job to. Specify an alternate queue and the maximum time that your job will wait in
   * the initial queue before hopping. For more information about this feature, see the AWS
   * Elemental MediaConvert User Guide.
   */
  hopDestinations?: HopDestination[];
  /** The name of the job template you are creating. */
  name: string;
  /**
   * Specify the relative priority for this job. In any given queue, the service begins processing
   * the job with the highest value first. When more than one job has the same priority, the service
   * begins processing the job that you submitted first. If you don't specify a priority, the
   * service uses the default value 0.
   */
  priority?: number;
  /**
   * Optional. The queue that jobs created from this template are assigned to. If you don't specify
   * this, jobs will go to the default queue.
   */
  queue?: string;
  settings: JobTemplateSettings;
  /**
   * Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the
   * interval, in seconds, between status updates. MediaConvert sends an update at this interval
   * from the time the service begins processing your job to the time it completes the transcode or
   * encounters an error.
   */
  statusUpdateInterval?: StatusUpdateInterval;
  /**
   * The tags that you want to add to the resource. You can tag resources with a key-value pair or
   * with only a key.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplates2017829RequestSchema: Schema<JobTemplates2017829Request> =
  s.object<JobTemplates2017829Request>(
    {
      accelerationSettings: s.optional(s.lazy(() => accelerationSettingsSchema)),
      category: s.optional(s.string()),
      description: s.optional(s.string()),
      elementalInferenceSettings: s.optional(s.lazy(() => elementalInferenceSettingsSchema)),
      hopDestinations: s.optional(s.array(s.lazy(() => hopDestinationSchema))),
      name: s.string(),
      priority: s.optional(s.int()),
      queue: s.optional(s.string()),
      settings: jobTemplateSettingsSchema,
      statusUpdateInterval: s.optional(s.lazy(() => statusUpdateIntervalSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        accelerationSettings: "AccelerationSettings",
        category: "Category",
        description: "Description",
        elementalInferenceSettings: "ElementalInferenceSettings",
        hopDestinations: "HopDestinations",
        name: "Name",
        priority: "Priority",
        queue: "Queue",
        settings: "Settings",
        statusUpdateInterval: "StatusUpdateInterval",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
