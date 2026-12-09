import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gapHandlingSchema, type GapHandling } from "./gap-handling.js";

export type InputTamsSettings = {
  /**
   * Specify the ARN (Amazon Resource Name) of an EventBridge Connection to authenticate with your
   * TAMS server. The EventBridge Connection stores your authentication credentials securely.
   * MediaConvert assumes your job's IAM role to access this connection, so ensure the role has the
   * events:RetrieveConnectionCredentials, secretsmanager:DescribeSecret, and
   * secretsmanager:GetSecretValue permissions. Format:
   * arn:aws:events:region:account-id:connection/connection-name/unique-id This setting is required
   * when you include TAMS settings in your job.
   */
  authConnectionArn?: string;
  /**
   * Specify how MediaConvert handles gaps between media segments in your TAMS source. Gaps can
   * occur in live streams due to network issues or other interruptions. Choose from the following
   * options: * Skip gaps - Default. Skip over gaps and join segments together. This creates a
   * continuous output with no blank frames, but may cause timeline discontinuities. * Fill with
   * black - Insert black frames to fill gaps between segments. This maintains timeline continuity
   * but adds black frames where content is missing. * Hold last frame - Repeat the last frame
   * before a gap until the next segment begins. This
   */
  gapHandling?: GapHandling;
  /**
   * Specify the unique identifier for the media source in your TAMS server. MediaConvert uses this
   * source ID to locate the appropriate flows containing the media segments you want to process.
   * The source ID corresponds to a specific media source registered in your TAMS server. This
   * source must be of type urn:x-nmos:format:multi, and can can reference multiple flows for audio,
   * video, or combined audio/video content. MediaConvert automatically selects the highest quality
   * flows available for your job. This setting is required when you include TAMS settings in your
   * job.
   */
  sourceId?: string;
  /**
   * Specify the time range of media segments to retrieve from your TAMS server. MediaConvert
   * fetches only the segments that fall within this range. Use the format specified by your TAMS
   * server implementation. This must be two timestamp values with the format
   * {sign?}{seconds}:{nanoseconds}, separated by an underscore, surrounded by either parentheses or
   * square brackets. Example: [15:0_35:0) This setting is required when you include TAMS settings
   * in your job.
   */
  timerange?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputTamsSettingsSchema: Schema<InputTamsSettings> = s.object<InputTamsSettings>(
  {
    authConnectionArn: s.optional(s.string()),
    gapHandling: s.optional(s.lazy(() => gapHandlingSchema)),
    sourceId: s.optional(s.string()),
    timerange: s.optional(s.string()),
    _keysMap: {
      authConnectionArn: "AuthConnectionArn",
      gapHandling: "GapHandling",
      sourceId: "SourceId",
      timerange: "Timerange",
    },
  },
  { additionalProperties: s.json() },
);
