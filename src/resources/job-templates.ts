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
import {
  createJobTemplateResponseSchema,
  type CreateJobTemplateResponse,
} from "../models/create-job-template-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getJobTemplateResponseSchema,
  type GetJobTemplateResponse,
} from "../models/get-job-template-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  jobTemplates2017829RequestUpdateJobTemplateSchema,
  type JobTemplates2017829RequestUpdateJobTemplate,
} from "../models/job-templates2017829-request-update-job-template.js";
import {
  jobTemplates2017829RequestSchema,
  type JobTemplates2017829Request,
} from "../models/job-templates2017829-request.js";
import { listBySchema, type ListBy } from "../models/list-by.js";
import {
  listJobTemplatesResponseSchema,
  type ListJobTemplatesResponse,
} from "../models/list-job-templates-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { orderSchema, type Order } from "../models/order.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateJobTemplateResponseSchema,
  type UpdateJobTemplateResponse,
} from "../models/update-job-template-response.js";
import type { Servers } from "../servers.js";

export class JobTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Job Template
   *
   * @remarks
   * Create a new job template. For information about job templates see the User Guide at
   * http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.CreateJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createJobTemplate(
    request: JobTemplates.CreateJobTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2017-08-29/jobTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobTemplates2017829RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createJobTemplateResponseSchema },
        errorFactory: JobTemplates.CreateJobTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Job Template
   *
   * @remarks
   * Permanently delete a job template you have created.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.DeleteJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteJobTemplate(
    request: JobTemplates.DeleteJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, JobTemplates.DeleteJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2017-08-29/jobTemplates/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: JobTemplates.DeleteJobTemplateError,
      },
      options,
    );
  }

  /**
   * Get Job Template
   *
   * @remarks
   * Retrieve the JSON for a specific job template.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.GetJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getJobTemplate(
    request: JobTemplates.GetJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetJobTemplateResponse, JobTemplates.GetJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2017-08-29/jobTemplates/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobTemplateResponseSchema },
        errorFactory: JobTemplates.GetJobTemplateError,
      },
      options,
    );
  }

  /**
   * List Job Templates
   *
   * @remarks
   * Retrieve a JSON array of up to twenty of your job templates. This will return the templates
   * themselves, not just a list of them. To retrieve the next twenty templates, use the nextToken
   * string returned with the array
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.ListJobTemplatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobTemplates(
    request: JobTemplates.ListJobTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2017-08-29/jobTemplates"),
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
        success: { kind: "json", schema: listJobTemplatesResponseSchema },
        errorFactory: JobTemplates.ListJobTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Job Template
   *
   * @remarks
   * Modify one of your existing job templates.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.UpdateJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconvertError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateJobTemplate(
    request: JobTemplates.UpdateJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateJobTemplateResponse, JobTemplates.UpdateJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2017-08-29/jobTemplates/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobTemplates2017829RequestUpdateJobTemplateSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateJobTemplateResponseSchema },
        errorFactory: JobTemplates.UpdateJobTemplateError,
      },
      options,
    );
  }
}

export namespace JobTemplates {
  export type CreateJobTemplateRequest = {
    body?: JobTemplates2017829Request;
  };

  export class CreateJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateJobTemplateError> = [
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

  export type DeleteJobTemplateRequest = {
    /** The name of the job template to be deleted. */
    name: string;
  };

  export class DeleteJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobTemplateError> = [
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

  export type GetJobTemplateRequest = {
    /** The name of the job template. */
    name: string;
  };

  export class GetJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobTemplateError> = [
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

  export type ListJobTemplatesRequest = {
    /**
     * Optionally, specify a job template category to limit responses to only job templates from
     * that category.
     */
    category?: string;
    /**
     * Optional. When you request a list of job templates, you can choose to list them
     * alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service
     * will list them by name.
     */
    listBy?: ListBy;
    /** Optional. Number of job templates, up to twenty, that will be returned at one time. */
    maxResults?: number;
    /**
     * Use this string, provided with the response to a previous request, to request the next batch
     * of job templates.
     */
    nextToken?: string;
    /**
     * Optional. When you request lists of resources, you can specify whether they are sorted in
     * ASCENDING or DESCENDING order. Default varies by resource.
     */
    order?: Order;
  };

  export class ListJobTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobTemplatesError> = [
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

  export type UpdateJobTemplateRequest = {
    /** The name of the job template you are modifying */
    name: string;
    body?: JobTemplates2017829RequestUpdateJobTemplate;
  };

  export class UpdateJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateJobTemplateError> = [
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
