<!-- Generated file — do not edit; regenerated with the SDK. -->

# JobTemplates — operations

Accessor: `client.jobTemplates` · Source: `src/resources/job-templates.ts` · 5 operations · Request and error types: namespace `JobTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconvert`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createJobTemplate

- **Signature**: `createJobTemplate(request?: JobTemplates.CreateJobTemplateRequest, options?: RequestOptions): ApiPromise<CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError>`
- **Wire**: `POST /2017-08-29/jobTemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateJobTemplateResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `JobTemplates.CreateJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.CreateJobTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `JobTemplates2017829Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobTemplates2017829Request` | `jobTemplates2017829RequestSchema` | `src/models/job-templates2017829-request.ts` |
| `CreateJobTemplateResponse` | `createJobTemplateResponseSchema` | `src/models/create-job-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteJobTemplate

- **Signature**: `deleteJobTemplate(request: JobTemplates.DeleteJobTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, JobTemplates.DeleteJobTemplateError>`
- **Wire**: `DELETE /2017-08-29/jobTemplates/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `JobTemplates.DeleteJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.DeleteJobTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getJobTemplate

- **Signature**: `getJobTemplate(request: JobTemplates.GetJobTemplateRequest, options?: RequestOptions): ApiPromise<GetJobTemplateResponse, JobTemplates.GetJobTemplateError>`
- **Wire**: `GET /2017-08-29/jobTemplates/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobTemplateResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `JobTemplates.GetJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.GetJobTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobTemplateResponse` | `getJobTemplateResponseSchema` | `src/models/get-job-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listJobTemplates

- **Signature**: `listJobTemplates(request?: JobTemplates.ListJobTemplatesRequest, options?: RequestOptions): ApiPromise<ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError>`
- **Wire**: `GET /2017-08-29/jobTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobTemplatesResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `JobTemplates.ListJobTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.ListJobTemplatesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `category` | `query` | `string` | no |
| `listBy` | `query` | `ListBy` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `order` | `query` | `Order` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBy` | `listBySchema` | `src/models/list-by.ts` |
| `Order` | `orderSchema` | `src/models/order.ts` |
| `ListJobTemplatesResponse` | `listJobTemplatesResponseSchema` | `src/models/list-job-templates-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateJobTemplate

- **Signature**: `updateJobTemplate(request: JobTemplates.UpdateJobTemplateRequest, options?: RequestOptions): ApiPromise<UpdateJobTemplateResponse, JobTemplates.UpdateJobTemplateError>`
- **Wire**: `PUT /2017-08-29/jobTemplates/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateJobTemplateResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `JobTemplates.UpdateJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.UpdateJobTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `JobTemplates2017829RequestUpdateJobTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobTemplates2017829RequestUpdateJobTemplate` | `jobTemplates2017829RequestUpdateJobTemplateSchema` | `src/models/job-templates2017829-request-update-job-template.ts` |
| `UpdateJobTemplateResponse` | `updateJobTemplateResponseSchema` | `src/models/update-job-template-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

