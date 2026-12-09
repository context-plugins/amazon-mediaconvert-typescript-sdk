import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeWatermarkProcessSchema, type ActiveWatermarkProcess } from "./active-watermark-process.js";
import { sourceWatermarkStatusSchema, type SourceWatermarkStatus } from "./source-watermark-status.js";
import { uniqueTicPerAudioTrackSchema, type UniqueTicPerAudioTrack } from "./unique-tic-per-audio-track.js";

export type NielsenNonLinearWatermarkSettings = {
  /**
   * Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and
   * NW, you must provide a value for the setting SID. When you choose CBET, you must provide a
   * value for the setting CSID. When you choose NAES 2, NW, and CBET, you must provide values for
   * both of these settings.
   */
  activeWatermarkProcess?: ActiveWatermarkProcess;
  /**
   * Optional. Use this setting when you want the service to include an ADI file in the Nielsen
   * metadata .zip file. To provide an ADI file, store it in Amazon S3 and provide a URL to it here.
   * The URL should be in the following format: S3://bucket/path/ADI-file. For more information
   * about the metadata .zip file, see the setting Metadata destination.
   */
  adiFilename?: string;
  /**
   * Use the asset ID that you provide to Nielsen to uniquely identify this asset. Required for all
   * Nielsen non-linear watermarking.
   */
  assetId?: string;
  /**
   * Use the asset name that you provide to Nielsen for this asset. Required for all Nielsen
   * non-linear watermarking.
   */
  assetName?: string;
  /**
   * Use the CSID that Nielsen provides to you. This CBET source ID should be unique to your Nielsen
   * account but common to all of your output assets that have CBET watermarking. Required when you
   * choose a value for the setting Watermark types that includes CBET.
   */
  cbetSourceId?: string;
  /** Optional. If this asset uses an episode ID with Nielsen, provide it here. */
  episodeId?: string;
  /**
   * Specify the Amazon S3 location where you want MediaConvert to save your Nielsen non-linear
   * metadata .zip file. This Amazon S3 bucket must be in the same Region as the one where you do
   * your MediaConvert transcoding. If you want to include an ADI file in this .zip file, use the
   * setting ADI file to specify it. MediaConvert delivers the Nielsen metadata .zip files only to
   * your metadata destination Amazon S3 bucket. It doesn't deliver the .zip files to Nielsen. You
   * are responsible for delivering the metadata .zip files to Nielsen.
   */
  metadataDestination?: string;
  /**
   * Use the SID that Nielsen provides to you. This source ID should be unique to your Nielsen
   * account but common to all of your output assets. Required for all Nielsen non-linear
   * watermarking. This ID should be unique to your Nielsen account but common to all of your output
   * assets. Required for all Nielsen non-linear watermarking.
   */
  sourceId?: number;
  /**
   * Required. Specify whether your source content already contains Nielsen non-linear watermarks.
   * When you set this value to Watermarked, the service fails the job. Nielsen requires that you
   * add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen
   * watermarks.
   */
  sourceWatermarkStatus?: SourceWatermarkStatus;
  /**
   * Specify the endpoint for the TIC server that you have deployed and configured in the AWS Cloud.
   * Required for all Nielsen non-linear watermarking. MediaConvert can't connect directly to a TIC
   * server. Instead, you must use API Gateway to provide a RESTful interface between MediaConvert
   * and a TIC server that you deploy in your AWS account. For more information on deploying a TIC
   * server in your AWS account and the required API Gateway, contact Nielsen support.
   */
  ticServerUrl?: string;
  /**
   * To create assets that have the same TIC values in each audio track, keep the default value
   * Share TICs. To create assets that have unique TIC values for each audio track, choose Use
   * unique TICs.
   */
  uniqueTicPerAudioTrack?: UniqueTicPerAudioTrack;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nielsenNonLinearWatermarkSettingsSchema: Schema<NielsenNonLinearWatermarkSettings> =
  s.object<NielsenNonLinearWatermarkSettings>(
    {
      activeWatermarkProcess: s.optional(s.lazy(() => activeWatermarkProcessSchema)),
      adiFilename: s.optional(s.string()),
      assetId: s.optional(s.string()),
      assetName: s.optional(s.string()),
      cbetSourceId: s.optional(s.string()),
      episodeId: s.optional(s.string()),
      metadataDestination: s.optional(s.string()),
      sourceId: s.optional(s.int()),
      sourceWatermarkStatus: s.optional(s.lazy(() => sourceWatermarkStatusSchema)),
      ticServerUrl: s.optional(s.string()),
      uniqueTicPerAudioTrack: s.optional(s.lazy(() => uniqueTicPerAudioTrackSchema)),
      _keysMap: {
        activeWatermarkProcess: "ActiveWatermarkProcess",
        adiFilename: "AdiFilename",
        assetId: "AssetId",
        assetName: "AssetName",
        cbetSourceId: "CbetSourceId",
        episodeId: "EpisodeId",
        metadataDestination: "MetadataDestination",
        sourceId: "SourceId",
        sourceWatermarkStatus: "SourceWatermarkStatus",
        ticServerUrl: "TicServerUrl",
        uniqueTicPerAudioTrack: "UniqueTicPerAudioTrack",
      },
    },
    { additionalProperties: s.json() },
  );
