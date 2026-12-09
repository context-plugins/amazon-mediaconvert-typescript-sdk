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
import { typeJobTemplateSchema, type TypeJobTemplate } from "./type-job-template.js";

export type JobTemplate = {
  accelerationSettings?: AccelerationSettings;
  /** An identifier for this resource that is unique within all of AWS. */
  arn?: string;
  /** An optional category you create to organize your job templates. */
  category?: string;
  /** The timestamp in epoch seconds for Job template creation. */
  createdAt?: Date;
  /** An optional description you create for each job template. */
  description?: string;
  elementalInferenceSettings?: ElementalInferenceSettings;
  /** Optional list of hop destinations. */
  hopDestinations?: HopDestination[];
  /** The timestamp in epoch seconds when the Job template was last updated. */
  lastUpdated?: Date;
  /** A name you create for each job template. Each name must be unique within your account. */
  name: string;
  /** Relative priority on the job. */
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
   * A job template can be of two types: system or custom. System or built-in job templates can't be
   * modified or deleted by the user.
   */
  type?: TypeJobTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobTemplateSchema: Schema<JobTemplate> = s.object<JobTemplate>(
  {
    accelerationSettings: s.optional(s.lazy(() => accelerationSettingsSchema)),
    arn: s.optional(s.string()),
    category: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    elementalInferenceSettings: s.optional(s.lazy(() => elementalInferenceSettingsSchema)),
    hopDestinations: s.optional(s.array(s.lazy(() => hopDestinationSchema))),
    lastUpdated: s.optional(s.dateTime()),
    name: s.string(),
    priority: s.optional(s.int()),
    queue: s.optional(s.string()),
    settings: jobTemplateSettingsSchema,
    statusUpdateInterval: s.optional(s.lazy(() => statusUpdateIntervalSchema)),
    type: s.optional(s.lazy(() => typeJobTemplateSchema)),
    _keysMap: {
      accelerationSettings: "AccelerationSettings",
      arn: "Arn",
      category: "Category",
      createdAt: "CreatedAt",
      description: "Description",
      elementalInferenceSettings: "ElementalInferenceSettings",
      hopDestinations: "HopDestinations",
      lastUpdated: "LastUpdated",
      name: "Name",
      priority: "Priority",
      queue: "Queue",
      settings: "Settings",
      statusUpdateInterval: "StatusUpdateInterval",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
