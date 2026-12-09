import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KantarWatermarkSettings = {
  /** Provide an audio channel name from your Kantar audio license. */
  channelName?: string;
  /** Specify a unique identifier for Kantar to use for this piece of content. */
  contentReference?: string;
  /**
   * Provide the name of the AWS Secrets Manager secret where your Kantar credentials are stored.
   * Note that your MediaConvert service role must provide access to this secret. For more
   * information, see
   * https://docs.aws.amazon.com/mediaconvert/latest/ug/granting-permissions-for-mediaconvert-to-access-secrets-manager-secret.html.
   * For instructions on creating a secret, see
   * https://docs.aws.amazon.com/secretsmanager/latest/userguide/tutorials_basic.html, in the AWS
   * Secrets Manager User Guide.
   */
  credentialsSecretName?: string;
  /**
   * Optional. Specify an offset, in whole seconds, from the start of your output and the beginning
   * of the watermarking. When you don't specify an offset, Kantar defaults to zero.
   */
  fileOffset?: number;
  /** Provide your Kantar license ID number. You should get this number from Kantar. */
  kantarLicenseId?: number;
  /** Provide the HTTPS endpoint to the Kantar server. You should get this endpoint from Kantar. */
  kantarServerUrl?: string;
  /**
   * Optional. Specify the Amazon S3 bucket where you want MediaConvert to store your Kantar
   * watermark XML logs. When you don't specify a bucket, MediaConvert doesn't save these logs. Note
   * that your MediaConvert service role must provide access to this location. For more information,
   * see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html
   */
  logDestination?: string;
  /**
   * You can optionally use this field to specify the first timestamp that Kantar embeds during
   * watermarking. Kantar suggests that you be very cautious when using this Kantar feature, and
   * that you use it only on channels that are managed specifically for use with this feature by
   * your Audience Measurement Operator. For more information about this feature, contact Kantar
   * technical support.
   */
  metadata3?: string;
  /** Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters. */
  metadata4?: string;
  /** Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters. */
  metadata5?: string;
  /** Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters. */
  metadata6?: string;
  /** Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters. */
  metadata7?: string;
  /** Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters. */
  metadata8?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kantarWatermarkSettingsSchema: Schema<KantarWatermarkSettings> =
  s.object<KantarWatermarkSettings>(
    {
      channelName: s.optional(s.string()),
      contentReference: s.optional(s.string()),
      credentialsSecretName: s.optional(s.string()),
      fileOffset: s.optional(s.float64()),
      kantarLicenseId: s.optional(s.int()),
      kantarServerUrl: s.optional(s.string()),
      logDestination: s.optional(s.string()),
      metadata3: s.optional(s.string()),
      metadata4: s.optional(s.string()),
      metadata5: s.optional(s.string()),
      metadata6: s.optional(s.string()),
      metadata7: s.optional(s.string()),
      metadata8: s.optional(s.string()),
      _keysMap: {
        channelName: "ChannelName",
        contentReference: "ContentReference",
        credentialsSecretName: "CredentialsSecretName",
        fileOffset: "FileOffset",
        kantarLicenseId: "KantarLicenseId",
        kantarServerUrl: "KantarServerUrl",
        logDestination: "LogDestination",
        metadata3: "Metadata3",
        metadata4: "Metadata4",
        metadata5: "Metadata5",
        metadata6: "Metadata6",
        metadata7: "Metadata7",
        metadata8: "Metadata8",
      },
    },
    { additionalProperties: s.json() },
  );
