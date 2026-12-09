import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createPresetResponseSchema, type CreatePresetResponse } from "../models/create-preset-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import { getPresetResponseSchema, type GetPresetResponse } from "../models/get-preset-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listBySchema, type ListBy } from "../models/list-by.js";
import { listPresetsResponseSchema, type ListPresetsResponse } from "../models/list-presets-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { orderSchema, type Order } from "../models/order.js";
import {
  presets2017829RequestUpdatePresetSchema,
  type Presets2017829RequestUpdatePreset,
} from "../models/presets2017829-request-update-preset.js";
import { presets2017829RequestSchema, type Presets2017829Request } from "../models/presets2017829-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { updatePresetResponseSchema, type UpdatePresetResponse } from "../models/update-preset-response.js";
import type { Servers } from "../servers.js";

export class Presets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Preset
   *
   * @remarks
   * Create a new preset. For information about job templates see the User Guide at
   * http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html
   *
   * @returns Success
   *
   * @throws {@link Presets.CreatePresetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPreset(
    request: Presets.CreatePresetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePresetResponse, Presets.CreatePresetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2017-08-29/presets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => presets2017829RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPresetResponseSchema },
        errorFactory: Presets.CreatePresetError,
      },
      options,
    );
  }

  /**
   * Delete Preset
   *
   * @remarks
   * Permanently delete a preset you have created.
   *
   * @returns Success
   *
   * @throws {@link Presets.DeletePresetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePreset(
    request: Presets.DeletePresetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Presets.DeletePresetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2017-08-29/presets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Presets.DeletePresetError,
      },
      options,
    );
  }

  /**
   * Get Preset
   *
   * @remarks
   * Retrieve the JSON for a specific preset.
   *
   * @returns Success
   *
   * @throws {@link Presets.GetPresetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPreset(
    request: Presets.GetPresetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPresetResponse, Presets.GetPresetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2017-08-29/presets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPresetResponseSchema },
        errorFactory: Presets.GetPresetError,
      },
      options,
    );
  }

  /**
   * List Presets
   *
   * @remarks
   * Retrieve a JSON array of up to twenty of your presets. This will return the presets themselves,
   * not just a list of them. To retrieve the next twenty presets, use the nextToken string returned
   * with the array.
   *
   * @returns Success
   *
   * @throws {@link Presets.ListPresetsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPresets(
    request: Presets.ListPresetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPresetsResponse, Presets.ListPresetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2017-08-29/presets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "listBy", value: request.listBy, schema: s.optional(s.lazy(() => listBySchema)) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.lazy(() => orderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPresetsResponseSchema },
        errorFactory: Presets.ListPresetsError,
      },
      options,
    );
  }

  /**
   * Update Preset
   *
   * @remarks
   * Modify one of your existing presets.
   *
   * @returns Success
   *
   * @throws {@link Presets.UpdatePresetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePreset(
    request: Presets.UpdatePresetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePresetResponse, Presets.UpdatePresetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2017-08-29/presets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => presets2017829RequestUpdatePresetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePresetResponseSchema },
        errorFactory: Presets.UpdatePresetError,
      },
      options,
    );
  }
}

export namespace Presets {
  export type CreatePresetRequest = {
    body?: Presets2017829Request;
  };

  export class CreatePresetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePresetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DeletePresetRequest = {
    /** The name of the preset to be deleted. */
    name: string;
  };

  export class DeletePresetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePresetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetPresetRequest = {
    /** The name of the preset. */
    name: string;
  };

  export class GetPresetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPresetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListPresetsRequest = {
    /**
     * Optionally, specify a preset category to limit responses to only presets from that category.
     */
    category?: string;
    /**
     * Optional. When you request a list of presets, you can choose to list them alphabetically by
     * NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by
     * name.
     */
    listBy?: ListBy;
    /** Optional. Number of presets, up to twenty, that will be returned at one time */
    maxResults?: number;
    /**
     * Use this string, provided with the response to a previous request, to request the next batch
     * of presets.
     */
    nextToken?: string;
    /**
     * Optional. When you request lists of resources, you can specify whether they are sorted in
     * ASCENDING or DESCENDING order. Default varies by resource.
     */
    order?: Order;
  };

  export class ListPresetsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPresetsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdatePresetRequest = {
    /** The name of the preset you are modifying. */
    name: string;
    body?: Presets2017829RequestUpdatePreset;
  };

  export class UpdatePresetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePresetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
