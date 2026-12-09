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
import { createQueueResponseSchema, type CreateQueueResponse } from "../models/create-queue-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import { getQueueResponseSchema, type GetQueueResponse } from "../models/get-queue-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listByAwsElementalMediaConvertQueuesApiSchema,
  type ListByAwsElementalMediaConvertQueuesApi,
} from "../models/list-by-aws-elemental-media-convert-queues-api.js";
import { listQueuesResponseSchema, type ListQueuesResponse } from "../models/list-queues-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { orderSchema, type Order } from "../models/order.js";
import {
  queues2017829RequestUpdateQueueSchema,
  type Queues2017829RequestUpdateQueue,
} from "../models/queues2017829-request-update-queue.js";
import { queues2017829RequestSchema, type Queues2017829Request } from "../models/queues2017829-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { updateQueueResponseSchema, type UpdateQueueResponse } from "../models/update-queue-response.js";
import type { Servers } from "../servers.js";

export class Queues {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Queue
   *
   * @remarks
   * Create a new transcoding queue. For information about queues, see Working With Queues in the
   * User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html
   *
   * @returns Success
   *
   * @throws {@link Queues.CreateQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createQueue(
    request: Queues.CreateQueueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateQueueResponse, Queues.CreateQueueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2017-08-29/queues"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queues2017829RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createQueueResponseSchema },
        errorFactory: Queues.CreateQueueError,
      },
      options,
    );
  }

  /**
   * Delete Queue
   *
   * @remarks
   * Permanently delete a queue you have created.
   *
   * @returns Success
   *
   * @throws {@link Queues.DeleteQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteQueue(
    request: Queues.DeleteQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Queues.DeleteQueueError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2017-08-29/queues/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Queues.DeleteQueueError,
      },
      options,
    );
  }

  /**
   * Get Queue
   *
   * @remarks
   * Retrieve the JSON for a specific queue.
   *
   * @returns Success
   *
   * @throws {@link Queues.GetQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueue(
    request: Queues.GetQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueueResponse, Queues.GetQueueError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2017-08-29/queues/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueueResponseSchema },
        errorFactory: Queues.GetQueueError,
      },
      options,
    );
  }

  /**
   * List Queues
   *
   * @remarks
   * Retrieve a JSON array of up to twenty of your queues. This will return the queues themselves,
   * not just a list of them. To retrieve the next twenty queues, use the nextToken string returned
   * with the array.
   *
   * @returns Success
   *
   * @throws {@link Queues.ListQueuesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueues(
    request: Queues.ListQueuesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListQueuesResponse, Queues.ListQueuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2017-08-29/queues"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "listBy",
            value: request.listBy,
            schema: s.optional(s.lazy(() => listByAwsElementalMediaConvertQueuesApiSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "order", value: request.order, schema: s.optional(s.lazy(() => orderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueuesResponseSchema },
        errorFactory: Queues.ListQueuesError,
      },
      options,
    );
  }

  /**
   * Update Queue
   *
   * @remarks
   * Modify one of your existing queues.
   *
   * @returns Success
   *
   * @throws {@link Queues.UpdateQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateQueue(
    request: Queues.UpdateQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateQueueResponse, Queues.UpdateQueueError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2017-08-29/queues/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queues2017829RequestUpdateQueueSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateQueueResponseSchema },
        errorFactory: Queues.UpdateQueueError,
      },
      options,
    );
  }
}

export namespace Queues {
  export type CreateQueueRequest = {
    body?: Queues2017829Request;
  };

  export class CreateQueueError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQueueError> = [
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

  export type DeleteQueueRequest = {
    /** The name of the queue that you want to delete. */
    name: string;
  };

  export class DeleteQueueError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueueError> = [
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

  export type GetQueueRequest = {
    /** The name of the queue that you want information about. */
    name: string;
  };

  export class GetQueueError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueueError> = [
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

  export type ListQueuesRequest = {
    /**
     * Optional. When you request a list of queues, you can choose to list them alphabetically by
     * NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by
     * creation date.
     */
    listBy?: ListByAwsElementalMediaConvertQueuesApi;
    /** Optional. Number of queues, up to twenty, that will be returned at one time. */
    maxResults?: number;
    /**
     * Use this string, provided with the response to a previous request, to request the next batch
     * of queues.
     */
    nextToken?: string;
    /**
     * Optional. When you request lists of resources, you can specify whether they are sorted in
     * ASCENDING or DESCENDING order. Default varies by resource.
     */
    order?: Order;
  };

  export class ListQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueuesError> = [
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

  export type UpdateQueueRequest = {
    /** The name of the queue that you are modifying. */
    name: string;
    body?: Queues2017829RequestUpdateQueue;
  };

  export class UpdateQueueError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueError> = [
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
