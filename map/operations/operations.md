<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 6 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconvert`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createResourceShare

- **Signature**: `createResourceShare(request?: Operations.CreateResourceShareRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.CreateResourceShareError>`
- **Wire**: `POST /2017-08-29/resourceShares`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `Operations.CreateResourceShareError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateResourceShareRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResourceShares2017829Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceShares2017829Request` | `resourceShares2017829RequestSchema` | `src/models/resource-shares2017829-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getJobsQueryResults

- **Signature**: `getJobsQueryResults(request: Operations.GetJobsQueryResultsRequest, options?: RequestOptions): ApiPromise<GetJobsQueryResultsResponse, Operations.GetJobsQueryResultsError>`
- **Wire**: `GET /2017-08-29/jobsQueries/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobsQueryResultsResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `Operations.GetJobsQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetJobsQueryResultsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobsQueryResultsResponse` | `getJobsQueryResultsResponseSchema` | `src/models/get-jobs-query-results-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listVersions

- **Signature**: `listVersions(request?: Operations.ListVersionsRequest, options?: RequestOptions): ApiPromise<ListVersionsResponse, Operations.ListVersionsError>`
- **Wire**: `GET /2017-08-29/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVersionsResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `Operations.ListVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListVersionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVersionsResponse` | `listVersionsResponseSchema` | `src/models/list-versions-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### probe

- **Signature**: `probe(request?: Operations.ProbeRequest, options?: RequestOptions): ApiPromise<ProbeResponse, Operations.ProbeError>`
- **Wire**: `POST /2017-08-29/probe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProbeResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `Operations.ProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"unprocessableEntityException"` [422] `UnprocessableEntityException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ProbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Probe2017829Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Probe2017829Request` | `probe2017829RequestSchema` | `src/models/probe2017829-request.ts` |
| `ProbeResponse` | `probeResponseSchema` | `src/models/probe-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `UnprocessableEntityException` | `unprocessableEntityExceptionSchema` | `src/models/unprocessable-entity-exception.ts` |

### searchJobs

- **Signature**: `searchJobs(request?: Operations.SearchJobsRequest, options?: RequestOptions): ApiPromise<SearchJobsResponse, Operations.SearchJobsError>`
- **Wire**: `GET /2017-08-29/search`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SearchJobsResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `Operations.SearchJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchJobsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `inputFile` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `order` | `query` | `OrderSearchJobs` | no |
| `queue` | `query` | `string` | no |
| `status` | `query` | `StatusSearchJobs` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrderSearchJobs` | `orderSearchJobsSchema` | `src/models/order-search-jobs.ts` |
| `StatusSearchJobs` | `statusSearchJobsSchema` | `src/models/status-search-jobs.ts` |
| `SearchJobsResponse` | `searchJobsResponseSchema` | `src/models/search-jobs-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startJobsQuery

- **Signature**: `startJobsQuery(request?: Operations.StartJobsQueryRequest, options?: RequestOptions): ApiPromise<StartJobsQueryResponse, Operations.StartJobsQueryError>`
- **Wire**: `POST /2017-08-29/jobsQueries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartJobsQueryResponse`
- **Error**: `AmazonMediaconvertError` with `kind: "api"`, an instance of `Operations.StartJobsQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartJobsQueryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `JobsQueries2017829Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsQueries2017829Request` | `jobsQueries2017829RequestSchema` | `src/models/jobs-queries2017829-request.ts` |
| `StartJobsQueryResponse` | `startJobsQueryResponseSchema` | `src/models/start-jobs-query-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

