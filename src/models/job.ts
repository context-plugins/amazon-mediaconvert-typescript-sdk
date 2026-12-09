import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accelerationSettingsSchema, type AccelerationSettings } from "./acceleration-settings.js";
import { accelerationStatusSchema, type AccelerationStatus } from "./acceleration-status.js";
import { billingTagsSourceSchema, type BillingTagsSource } from "./billing-tags-source.js";
import { currentPhaseSchema, type CurrentPhase } from "./current-phase.js";
import {
  elementalInferenceConfigurationSchema,
  type ElementalInferenceConfiguration,
} from "./elemental-inference-configuration.js";
import {
  elementalInferenceSettingsSchema,
  type ElementalInferenceSettings,
} from "./elemental-inference-settings.js";
import { hopDestinationSchema, type HopDestination } from "./hop-destination.js";
import { jobMessagesSchema, type JobMessages } from "./job-messages.js";
import { jobSettingsSchema, type JobSettings } from "./job-settings.js";
import { outputGroupDetailSchema, type OutputGroupDetail } from "./output-group-detail.js";
import { queueTransitionSchema, type QueueTransition } from "./queue-transition.js";
import { shareStatusSchema, type ShareStatus } from "./share-status.js";
import { simulateReservedQueueSchema, type SimulateReservedQueue } from "./simulate-reserved-queue.js";
import { statusUpdateIntervalSchema, type StatusUpdateInterval } from "./status-update-interval.js";
import { statusSchema, type Status } from "./status.js";
import { timingSchema, type Timing } from "./timing.js";
import { warningGroupSchema, type WarningGroup } from "./warning-group.js";

export type Job = {
  accelerationSettings?: AccelerationSettings;
  /**
   * Describes whether the current job is running with accelerated transcoding. For jobs that have
   * Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE.
   * For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED,
   * AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially,
   * while the service determines whether the input files and job settings are compatible with
   * accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and
   * job settings aren't compatible with accelerated transc
   */
  accelerationStatus?: AccelerationStatus;
  /** An identifier for this resource that is unique within all of AWS. */
  arn?: string;
  /**
   * The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental
   * MediaConvert costs on any billing report that you set up.
   */
  billingTagsSource?: BillingTagsSource;
  /**
   * Prevent duplicate jobs from being created and ensure idempotency for your requests. A client
   * request token can be any string that includes up to 64 ASCII characters. If you reuse a client
   * request token within one minute of a successful request, the API returns the job details of the
   * original request instead. For more information see
   * https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.
   */
  clientRequestToken?: string;
  /** The time, in Unix epoch format in seconds, when the job got created. */
  createdAt?: Date;
  /** A job's phase can be PROBING, TRANSCODING OR UPLOADING */
  currentPhase?: CurrentPhase;
  elementalInferenceConfiguration?: ElementalInferenceConfiguration;
  elementalInferenceSettings?: ElementalInferenceSettings;
  /** Error code for the job */
  errorCode?: number;
  /** Error message of Job */
  errorMessage?: string;
  /** Optional list of hop destinations. */
  hopDestinations?: HopDestination[];
  /** A portion of the job's ARN, unique within your AWS Elemental MediaConvert resources */
  id?: string;
  /**
   * The Job engine version that you requested for your job. Valid versions are in a YYYY-MM-DD
   * format.
   */
  jobEngineVersionRequested?: string;
  /**
   * The Job engine version that your job used. Job engine versions are in a YYYY-MM-DD format. When
   * you request an expired version, the response for this property will be empty. Requests to
   * create jobs with an expired version result in a regular job, as if no specific Job engine
   * version was requested. When you request an invalid version, the response for this property will
   * be empty. Requests to create jobs with an invalid version result in a 400 error message, and no
   * job is created.
   */
  jobEngineVersionUsed?: string;
  /**
   * An estimate of how far your job has progressed. This estimate is shown as a percentage of the
   * total time from when your job leaves its queue to when your output files appear in your output
   * Amazon S3 bucket. AWS Elemental MediaConvert provides jobPercentComplete in CloudWatch
   * STATUS_UPDATE events and in the response to GetJob and ListJobs requests. The
   * jobPercentComplete estimate is reliable for the following input containers: Quicktime,
   * Transport Stream, MP4, and MXF. For some jobs, the service can't provide information about job
   * progress. In those cases, jobPercentComplete returns a null valu
   */
  jobPercentComplete?: number;
  /** The job template that the job is created from, if it is created from a job template. */
  jobTemplate?: string;
  /**
   * Contains information about the most recent share attempt for the job. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/creating-resource-share.html
   */
  lastShareDetails?: string;
  messages?: JobMessages;
  /** List of output group details */
  outputGroupDetails?: OutputGroupDetail[];
  /** Relative priority on the job. */
  priority?: number;
  /**
   * When you create a job, you can specify a queue to send it to. If you don't specify, the job
   * will go to the default queue. For more about queues, see the User Guide topic at
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html
   */
  queue?: string;
  /** The job's queue hopping history. */
  queueTransitions?: QueueTransition[];
  /**
   * The number of times that the service automatically attempted to process your job after
   * encountering an error.
   */
  retryCount?: number;
  /**
   * The IAM role you use for creating this job. For details about permissions, see the User Guide
   * topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html
   */
  role: string;
  settings: JobSettings;
  /** A job's share status can be NOT_SHARED, INITIATED, or SHARED */
  shareStatus?: ShareStatus;
  /**
   * Enable this setting when you run a test job to estimate how many reserved transcoding slots
   * (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with
   * similar performance to what you will see with one RTS in a reserved queue. This setting is
   * disabled by default.
   */
  simulateReservedQueue?: SimulateReservedQueue;
  /** A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR. */
  status?: Status;
  /**
   * Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the
   * interval, in seconds, between status updates. MediaConvert sends an update at this interval
   * from the time the service begins processing your job to the time it completes the transcode or
   * encounters an error.
   */
  statusUpdateInterval?: StatusUpdateInterval;
  timing?: Timing;
  /**
   * User-defined metadata that you want to associate with an MediaConvert job. You specify metadata
   * in key/value pairs.
   */
  userMetadata?: Record<string, string>;
  /**
   * Contains any warning messages for the job. Use to help identify potential issues with your
   * input, output, or job. For more information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html
   */
  warnings?: WarningGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    accelerationSettings: s.optional(s.lazy(() => accelerationSettingsSchema)),
    accelerationStatus: s.optional(s.lazy(() => accelerationStatusSchema)),
    arn: s.optional(s.string()),
    billingTagsSource: s.optional(s.lazy(() => billingTagsSourceSchema)),
    clientRequestToken: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    currentPhase: s.optional(s.lazy(() => currentPhaseSchema)),
    elementalInferenceConfiguration: s.optional(s.lazy(() => elementalInferenceConfigurationSchema)),
    elementalInferenceSettings: s.optional(s.lazy(() => elementalInferenceSettingsSchema)),
    errorCode: s.optional(s.int()),
    errorMessage: s.optional(s.string()),
    hopDestinations: s.optional(s.array(s.lazy(() => hopDestinationSchema))),
    id: s.optional(s.string()),
    jobEngineVersionRequested: s.optional(s.string()),
    jobEngineVersionUsed: s.optional(s.string()),
    jobPercentComplete: s.optional(s.int()),
    jobTemplate: s.optional(s.string()),
    lastShareDetails: s.optional(s.string()),
    messages: s.optional(s.lazy(() => jobMessagesSchema)),
    outputGroupDetails: s.optional(s.array(s.lazy(() => outputGroupDetailSchema))),
    priority: s.optional(s.int()),
    queue: s.optional(s.string()),
    queueTransitions: s.optional(s.array(s.lazy(() => queueTransitionSchema))),
    retryCount: s.optional(s.int()),
    role: s.string(),
    settings: jobSettingsSchema,
    shareStatus: s.optional(s.lazy(() => shareStatusSchema)),
    simulateReservedQueue: s.optional(s.lazy(() => simulateReservedQueueSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    statusUpdateInterval: s.optional(s.lazy(() => statusUpdateIntervalSchema)),
    timing: s.optional(s.lazy(() => timingSchema)),
    userMetadata: s.optional(s.record(s.string(), s.string())),
    warnings: s.optional(s.array(s.lazy(() => warningGroupSchema))),
    _keysMap: {
      accelerationSettings: "AccelerationSettings",
      accelerationStatus: "AccelerationStatus",
      arn: "Arn",
      billingTagsSource: "BillingTagsSource",
      clientRequestToken: "ClientRequestToken",
      createdAt: "CreatedAt",
      currentPhase: "CurrentPhase",
      elementalInferenceConfiguration: "ElementalInferenceConfiguration",
      elementalInferenceSettings: "ElementalInferenceSettings",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
      hopDestinations: "HopDestinations",
      id: "Id",
      jobEngineVersionRequested: "JobEngineVersionRequested",
      jobEngineVersionUsed: "JobEngineVersionUsed",
      jobPercentComplete: "JobPercentComplete",
      jobTemplate: "JobTemplate",
      lastShareDetails: "LastShareDetails",
      messages: "Messages",
      outputGroupDetails: "OutputGroupDetails",
      priority: "Priority",
      queue: "Queue",
      queueTransitions: "QueueTransitions",
      retryCount: "RetryCount",
      role: "Role",
      settings: "Settings",
      shareStatus: "ShareStatus",
      simulateReservedQueue: "SimulateReservedQueue",
      status: "Status",
      statusUpdateInterval: "StatusUpdateInterval",
      timing: "Timing",
      userMetadata: "UserMetadata",
      warnings: "Warnings",
    },
  },
  { additionalProperties: s.json() },
);
