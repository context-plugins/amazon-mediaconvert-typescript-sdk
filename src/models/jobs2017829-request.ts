import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accelerationSettingsSchema, type AccelerationSettings } from "./acceleration-settings.js";
import {
  billingTagsSourceJobs2017829RequestSchema,
  type BillingTagsSourceJobs2017829Request,
} from "./billing-tags-source-jobs2017829-request.js";
import {
  elementalInferenceSettingsSchema,
  type ElementalInferenceSettings,
} from "./elemental-inference-settings.js";
import { hopDestinationSchema, type HopDestination } from "./hop-destination.js";
import { jobSettingsSchema, type JobSettings } from "./job-settings.js";
import {
  simulateReservedQueueJobs2017829RequestSchema,
  type SimulateReservedQueueJobs2017829Request,
} from "./simulate-reserved-queue-jobs2017829-request.js";
import {
  statusUpdateIntervalJobs2017829RequestSchema,
  type StatusUpdateIntervalJobs2017829Request,
} from "./status-update-interval-jobs2017829-request.js";

export type Jobs2017829Request = {
  accelerationSettings?: AccelerationSettings;
  /**
   * Optionally choose a Billing tags source that AWS Billing and Cost Management will use to
   * display tags for individual output costs on any billing report that you set up. Leave blank to
   * use the default value, Job.
   */
  billingTagsSource?: BillingTagsSourceJobs2017829Request;
  /**
   * Prevent duplicate jobs from being created and ensure idempotency for your requests. A client
   * request token can be any string that includes up to 64 ASCII characters. If you reuse a client
   * request token within one minute of a successful request, the API returns the job details of the
   * original request instead. For more information see
   * https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.
   */
  clientRequestToken?: string;
  elementalInferenceSettings?: ElementalInferenceSettings;
  /**
   * Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you
   * submit your job to. Specify an alternate queue and the maximum time that your job will wait in
   * the initial queue before hopping. For more information about this feature, see the AWS
   * Elemental MediaConvert User Guide.
   */
  hopDestinations?: HopDestination[];
  /**
   * Use Job engine versions to run jobs for your production workflow on one version, while you test
   * and validate the latest version. Job engine versions represent periodically grouped
   * MediaConvert releases with new features, updates, improvements, and fixes. Job engine versions
   * are in a YYYY-MM-DD format. Note that the Job engine version feature is not publicly available
   * at this time. To request access, contact AWS support.
   */
  jobEngineVersion?: string;
  /**
   * Optional. When you create a job, you can either specify a job template or specify the
   * transcoding settings individually.
   */
  jobTemplate?: string;
  /**
   * Optional. Specify the relative priority for this job. In any given queue, the service begins
   * processing the job with the highest value first. When more than one job has the same priority,
   * the service begins processing the job that you submitted first. If you don't specify a
   * priority, the service uses the default value 0.
   */
  priority?: number;
  /**
   * Optional. When you create a job, you can specify a queue to send it to. If you don't specify,
   * the job will go to the default queue. For more about queues, see the User Guide topic at
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.
   */
  queue?: string;
  /**
   * Required. The IAM role you use for creating this job. For details about permissions, see the
   * User Guide topic at the User Guide at
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.
   */
  role: string;
  settings: JobSettings;
  /**
   * Optional. Enable this setting when you run a test job to estimate how many reserved transcoding
   * slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue
   * with similar performance to what you will see with one RTS in a reserved queue. This setting is
   * disabled by default.
   */
  simulateReservedQueue?: SimulateReservedQueueJobs2017829Request;
  /**
   * Optional. Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch
   * Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at
   * this interval from the time the service begins processing your job to the time it completes the
   * transcode or encounters an error.
   */
  statusUpdateInterval?: StatusUpdateIntervalJobs2017829Request;
  /**
   * Optional. The tags that you want to add to the resource. You can tag resources with a key-value
   * pair or with only a key. Use standard AWS tags on your job for automatic integration with AWS
   * services and for custom integrations and workflows.
   */
  tags?: Record<string, string>;
  /**
   * Optional. User-defined metadata that you want to associate with an MediaConvert job. You
   * specify metadata in key/value pairs. Use only for existing integrations or workflows that rely
   * on job metadata tags. Otherwise, we recommend that you use standard AWS tags.
   */
  userMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobs2017829RequestSchema: Schema<Jobs2017829Request> = s.object<Jobs2017829Request>(
  {
    accelerationSettings: s.optional(s.lazy(() => accelerationSettingsSchema)),
    billingTagsSource: s.optional(s.lazy(() => billingTagsSourceJobs2017829RequestSchema)),
    clientRequestToken: s.optional(s.string()),
    elementalInferenceSettings: s.optional(s.lazy(() => elementalInferenceSettingsSchema)),
    hopDestinations: s.optional(s.array(s.lazy(() => hopDestinationSchema))),
    jobEngineVersion: s.optional(s.string()),
    jobTemplate: s.optional(s.string()),
    priority: s.optional(s.int()),
    queue: s.optional(s.string()),
    role: s.string(),
    settings: jobSettingsSchema,
    simulateReservedQueue: s.optional(s.lazy(() => simulateReservedQueueJobs2017829RequestSchema)),
    statusUpdateInterval: s.optional(s.lazy(() => statusUpdateIntervalJobs2017829RequestSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    userMetadata: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      accelerationSettings: "AccelerationSettings",
      billingTagsSource: "BillingTagsSource",
      clientRequestToken: "ClientRequestToken",
      elementalInferenceSettings: "ElementalInferenceSettings",
      hopDestinations: "HopDestinations",
      jobEngineVersion: "JobEngineVersion",
      jobTemplate: "JobTemplate",
      priority: "Priority",
      queue: "Queue",
      role: "Role",
      settings: "Settings",
      simulateReservedQueue: "SimulateReservedQueue",
      statusUpdateInterval: "StatusUpdateInterval",
      tags: "Tags",
      userMetadata: "UserMetadata",
    },
  },
  { additionalProperties: s.json() },
);
