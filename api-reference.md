# Reference

> Source: [AmazonMediaconvertClient](src/client.ts)

## Certificates

> Source: [Certificates](src/resources/certificates.ts)

<details>
<summary><code>associateCertificate(request?: Certificates.AssociateCertificateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Certificates.AssociateCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates an AWS Certificate Manager (ACM) Amazon Resource Name (ARN) with AWS Elemental MediaConvert.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificates.associateCertificate();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Certificates.AssociateCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates.associateCertificate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Certificates2017829Request](src/models/certificates2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.associateCertificate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Certificates.AssociateCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.associateCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Certificates.AssociateCertificateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateCertificate(request: Certificates.DisassociateCertificateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Certificates.DisassociateCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an association between the Amazon Resource Name (ARN) of an AWS Certificate Manager (ACM) certificate and an AWS Elemental MediaConvert resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificates.disassociateCertificate({ arn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Certificates.DisassociateCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .disassociateCertificate({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the ACM certificate that you want to disassociate from your MediaConvert resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.disassociateCertificate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Certificates.DisassociateCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.disassociateCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Certificates.DisassociateCertificateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Endpoints

> Source: [Endpoints](src/resources/endpoints.ts)

<details>
<summary><code>describeEndpoints(request?: Endpoints.DescribeEndpointsRequest, options?: RequestOptions): ApiPromise&lt;DescribeEndpointsResponse, Endpoints.DescribeEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send a request with an empty body to the regional API endpoint to get your account API endpoint. Note that DescribeEndpoints is no longer required. We recommend that you send your requests directly to the regional endpoint instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoints.describeEndpoints();
  // TODO: Handle 'response' of type DescribeEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.DescribeEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints.describeEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Endpoints2017829Request](src/models/endpoints2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.describeEndpoints(request)`

- **OnSuccess**: <code>[DescribeEndpointsResponse](src/models/describe-endpoints-response.ts)</code>
- **OnError**: throws <code>[Endpoints.DescribeEndpointsError](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.describeEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeEndpointsResponse, Endpoints.DescribeEndpointsError&gt;</code>, with `result.value` of type <code>[DescribeEndpointsResponse](src/models/describe-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## JobTemplates

> Source: [JobTemplates](src/resources/job-templates.ts)

<details>
<summary><code>createJobTemplate(request?: JobTemplates.CreateJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new job template. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.createJobTemplate();
  // TODO: Handle 'response' of type CreateJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.CreateJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.createJobTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[JobTemplates2017829Request](src/models/job-templates2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.createJobTemplate(request)`

- **OnSuccess**: <code>[CreateJobTemplateResponse](src/models/create-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.CreateJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.createJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError&gt;</code>, with `result.value` of type <code>[CreateJobTemplateResponse](src/models/create-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteJobTemplate(request: JobTemplates.DeleteJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, JobTemplates.DeleteJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently delete a job template you have created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.deleteJobTemplate({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.DeleteJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.deleteJobTemplate({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job template to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.deleteJobTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[JobTemplates.DeleteJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.deleteJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, JobTemplates.DeleteJobTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobTemplate(request: JobTemplates.GetJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetJobTemplateResponse, JobTemplates.GetJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the JSON for a specific job template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.getJobTemplate({ name: "some example string" });
  // TODO: Handle 'response' of type GetJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.GetJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.getJobTemplate({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.getJobTemplate(request)`

- **OnSuccess**: <code>[GetJobTemplateResponse](src/models/get-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.GetJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.getJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobTemplateResponse, JobTemplates.GetJobTemplateError&gt;</code>, with `result.value` of type <code>[GetJobTemplateResponse](src/models/get-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobTemplates(request?: JobTemplates.ListJobTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array of up to twenty of your job templates. This will return the templates themselves, not just a list of them. To retrieve the next twenty templates, use the nextToken string returned with the array

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.listJobTemplates();
  // TODO: Handle 'response' of type ListJobTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.ListJobTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.listJobTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>category?</code> | <code>string</code> | Optionally, specify a job template category to limit responses to only job templates from that category. |
| <code>listBy?</code> | <code>[ListBy](src/models/list-by.ts)</code> | Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name. |
| <code>maxResults?</code> | <code>number</code> | Optional. Number of job templates, up to twenty, that will be returned at one time. |
| <code>nextToken?</code> | <code>string</code> | Use this string, provided with the response to a previous request, to request the next batch of job templates. |
| <code>order?</code> | <code>[Order](src/models/order.ts)</code> | Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.listJobTemplates(request)`

- **OnSuccess**: <code>[ListJobTemplatesResponse](src/models/list-job-templates-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.ListJobTemplatesError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.listJobTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError&gt;</code>, with `result.value` of type <code>[ListJobTemplatesResponse](src/models/list-job-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateJobTemplate(request: JobTemplates.UpdateJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;UpdateJobTemplateResponse, JobTemplates.UpdateJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modify one of your existing job templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.updateJobTemplate({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.UpdateJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.updateJobTemplate({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job template you are modifying |
| <code>body?</code> | <code>[JobTemplates2017829RequestUpdateJobTemplate](src/models/job-templates2017829-request-update-job-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.updateJobTemplate(request)`

- **OnSuccess**: <code>[UpdateJobTemplateResponse](src/models/update-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.UpdateJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.updateJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateJobTemplateResponse, JobTemplates.UpdateJobTemplateError&gt;</code>, with `result.value` of type <code>[UpdateJobTemplateResponse](src/models/update-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>cancelJob(request: Jobs.CancelJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Jobs.CancelJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently cancel a job. Once you have canceled a job, you can't start it again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.cancelJob({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CancelJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.cancelJob({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The Job ID of the job to be cancelled. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.cancelJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Jobs.CancelJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.cancelJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Jobs.CancelJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createJob(request?: Jobs.CreateJobRequest, options?: RequestOptions): ApiPromise&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new transcoding job. For information about jobs and job settings, see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.createJob();
  // TODO: Handle 'response' of type CreateJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CreateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.createJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Jobs2017829Request](src/models/jobs2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.createJob(request)`

- **OnSuccess**: <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CreateJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.createJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code>, with `result.value` of type <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise&lt;GetJobResponse, Jobs.GetJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the JSON for a specific transcoding job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getJob({ id: "some example string" });
  // TODO: Handle 'response' of type GetJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.getJob({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | the job ID of the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getJob(request)`

- **OnSuccess**: <code>[GetJobResponse](src/models/get-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.GetJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobResponse, Jobs.GetJobError&gt;</code>, with `result.value` of type <code>[GetJobResponse](src/models/get-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array of up to twenty of your most recently created jobs. This array includes in-process, completed, and errored jobs. This will return the jobs themselves, not just a list of the jobs. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobs();
  // TODO: Handle 'response' of type ListJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Optional. Number of jobs, up to twenty, that will be returned at one time. |
| <code>nextToken?</code> | <code>string</code> | Optional. Use this string, provided with the response to a previous request, to request the next batch of jobs. |
| <code>order?</code> | <code>[Order](src/models/order.ts)</code> | Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource. |
| <code>queue?</code> | <code>string</code> | Optional. Provide a queue name to get back only jobs from that queue. |
| <code>status?</code> | <code>[StatusListJobs](src/models/status-list-jobs.ts)</code> | Optional. A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobs(request)`

- **OnSuccess**: <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code>, with `result.value` of type <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createResourceShare(request?: Operations.CreateResourceShareRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.CreateResourceShareError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new resource share request for MediaConvert resources with AWS Support.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createResourceShare();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateResourceShareError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createResourceShare().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResourceShares2017829Request](src/models/resource-shares2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createResourceShare(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.CreateResourceShareError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createResourceShare(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.CreateResourceShareError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobsQueryResults(request: Operations.GetJobsQueryResultsRequest, options?: RequestOptions): ApiPromise&lt;GetJobsQueryResultsResponse, Operations.GetJobsQueryResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array of up to twenty of your most recent jobs matched by a jobs query.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getJobsQueryResults({ id: "some example string" });
  // TODO: Handle 'response' of type GetJobsQueryResultsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetJobsQueryResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getJobsQueryResults({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobsQueryResultsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the jobs query. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getJobsQueryResults(request)`

- **OnSuccess**: <code>[GetJobsQueryResultsResponse](src/models/get-jobs-query-results-response.ts)</code>
- **OnError**: throws <code>[Operations.GetJobsQueryResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getJobsQueryResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobsQueryResultsResponse, Operations.GetJobsQueryResultsError&gt;</code>, with `result.value` of type <code>[GetJobsQueryResultsResponse](src/models/get-jobs-query-results-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVersions(request?: Operations.ListVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListVersionsResponse, Operations.ListVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array of all available Job engine versions and the date they expire.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listVersions();
  // TODO: Handle 'response' of type ListVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Optional. Number of valid Job engine versions, up to twenty, that will be returned at one time. |
| <code>nextToken?</code> | <code>string</code> | Optional. Use this string, provided with the response to a previous request, to request the next batch of Job engine versions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listVersions(request)`

- **OnSuccess**: <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVersionsResponse, Operations.ListVersionsError&gt;</code>, with `result.value` of type <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>probe(request?: Operations.ProbeRequest, options?: RequestOptions): ApiPromise&lt;ProbeResponse, Operations.ProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use Probe to obtain detailed information about your input media files. Probe returns a JSON that includes container, codec, frame rate, resolution, track count, audio layout, captions, and more. You can use this information to learn more about your media files, or to help make decisions while automating your transcoding workflow. Probe supports the following input container formats: MP4, QuickTime (MOV), 3GP, 3G2, Matroska (MKV), WebM, MXF, MPEG-TS, MPEG-PS, AVI, WAV, MP3, FLAC, Ogg, and ASF (Windows Media / WMA). The fields that Probe returns vary by container and codec. A field isn't returned when the source doesn't contain it, or when it isn't available for that container and codec.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.probe();
  // TODO: Handle 'response' of type ProbeResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.probe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProbeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Probe2017829Request](src/models/probe2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.probe(request)`

- **OnSuccess**: <code>[ProbeResponse](src/models/probe-response.ts)</code>
- **OnError**: throws <code>[Operations.ProbeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.probe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProbeResponse, Operations.ProbeError&gt;</code>, with `result.value` of type <code>[ProbeResponse](src/models/probe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchJobs(request?: Operations.SearchJobsRequest, options?: RequestOptions): ApiPromise&lt;SearchJobsResponse, Operations.SearchJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array that includes job details for up to twenty of your most recent jobs. Optionally filter results further according to input file, queue, or status. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.searchJobs();
  // TODO: Handle 'response' of type SearchJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.searchJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>inputFile?</code> | <code>string</code> | Optional. Provide your input file URL or your partial input file name. The maximum length for an input file is 300 characters. |
| <code>maxResults?</code> | <code>number</code> | Optional. Number of jobs, up to twenty, that will be returned at one time. |
| <code>nextToken?</code> | <code>string</code> | Optional. Use this string, provided with the response to a previous request, to request the next batch of jobs. |
| <code>order?</code> | <code>[OrderSearchJobs](src/models/order-search-jobs.ts)</code> | Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource. |
| <code>queue?</code> | <code>string</code> | Optional. Provide a queue name, or a queue ARN, to return only jobs from that queue. |
| <code>status?</code> | <code>[StatusSearchJobs](src/models/status-search-jobs.ts)</code> | Optional. A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.searchJobs(request)`

- **OnSuccess**: <code>[SearchJobsResponse](src/models/search-jobs-response.ts)</code>
- **OnError**: throws <code>[Operations.SearchJobsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.searchJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchJobsResponse, Operations.SearchJobsError&gt;</code>, with `result.value` of type <code>[SearchJobsResponse](src/models/search-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startJobsQuery(request?: Operations.StartJobsQueryRequest, options?: RequestOptions): ApiPromise&lt;StartJobsQueryResponse, Operations.StartJobsQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start an asynchronous jobs query using the provided filters. To receive the list of jobs that match your query, call the GetJobsQueryResults API using the query ID returned by this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startJobsQuery();
  // TODO: Handle 'response' of type StartJobsQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartJobsQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startJobsQuery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartJobsQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[JobsQueries2017829Request](src/models/jobs-queries2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startJobsQuery(request)`

- **OnSuccess**: <code>[StartJobsQueryResponse](src/models/start-jobs-query-response.ts)</code>
- **OnError**: throws <code>[Operations.StartJobsQueryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startJobsQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartJobsQueryResponse, Operations.StartJobsQueryError&gt;</code>, with `result.value` of type <code>[StartJobsQueryResponse](src/models/start-jobs-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PolicyApi

> Source: [PolicyApi](src/resources/policy-api.ts)

<details>
<summary><code>deletePolicy(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, PolicyApi.DeletePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently delete a policy that you created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyApi.deletePolicy();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type PolicyApi.DeletePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyApi.deletePolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyApi.deletePolicy()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[PolicyApi.DeletePolicyError](src/resources/policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyApi.deletePolicy().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, PolicyApi.DeletePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicy(options?: RequestOptions): ApiPromise&lt;GetPolicyResponse, PolicyApi.GetPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the JSON for your policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyApi.getPolicy();
  // TODO: Handle 'response' of type GetPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyApi.GetPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyApi.getPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyApi.getPolicy()`

- **OnSuccess**: <code>[GetPolicyResponse](src/models/get-policy-response.ts)</code>
- **OnError**: throws <code>[PolicyApi.GetPolicyError](src/resources/policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyApi.getPolicy().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyResponse, PolicyApi.GetPolicyError&gt;</code>, with `result.value` of type <code>[GetPolicyResponse](src/models/get-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPolicy(request?: PolicyApi.PutPolicyRequest, options?: RequestOptions): ApiPromise&lt;PutPolicyResponse, PolicyApi.PutPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create or change your policy. For more information about policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyApi.putPolicy();
  // TODO: Handle 'response' of type PutPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyApi.PutPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyApi.putPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Policy2017829Request](src/models/policy2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyApi.putPolicy(request)`

- **OnSuccess**: <code>[PutPolicyResponse](src/models/put-policy-response.ts)</code>
- **OnError**: throws <code>[PolicyApi.PutPolicyError](src/resources/policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyApi.putPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutPolicyResponse, PolicyApi.PutPolicyError&gt;</code>, with `result.value` of type <code>[PutPolicyResponse](src/models/put-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Presets

> Source: [Presets](src/resources/presets.ts)

<details>
<summary><code>createPreset(request?: Presets.CreatePresetRequest, options?: RequestOptions): ApiPromise&lt;CreatePresetResponse, Presets.CreatePresetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new preset. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.presets.createPreset();
  // TODO: Handle 'response' of type CreatePresetResponse
} catch (err) {
  // TODO: Handle 'err' of type Presets.CreatePresetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.presets.createPreset().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePresetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Presets2017829Request](src/models/presets2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.presets.createPreset(request)`

- **OnSuccess**: <code>[CreatePresetResponse](src/models/create-preset-response.ts)</code>
- **OnError**: throws <code>[Presets.CreatePresetError](src/resources/presets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.presets.createPreset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePresetResponse, Presets.CreatePresetError&gt;</code>, with `result.value` of type <code>[CreatePresetResponse](src/models/create-preset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePreset(request: Presets.DeletePresetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Presets.DeletePresetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently delete a preset you have created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.presets.deletePreset({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Presets.DeletePresetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.presets.deletePreset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the preset to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.presets.deletePreset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Presets.DeletePresetError](src/resources/presets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.presets.deletePreset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Presets.DeletePresetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPreset(request: Presets.GetPresetRequest, options?: RequestOptions): ApiPromise&lt;GetPresetResponse, Presets.GetPresetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the JSON for a specific preset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.presets.getPreset({ name: "some example string" });
  // TODO: Handle 'response' of type GetPresetResponse
} catch (err) {
  // TODO: Handle 'err' of type Presets.GetPresetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.presets.getPreset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPresetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the preset. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.presets.getPreset(request)`

- **OnSuccess**: <code>[GetPresetResponse](src/models/get-preset-response.ts)</code>
- **OnError**: throws <code>[Presets.GetPresetError](src/resources/presets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.presets.getPreset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPresetResponse, Presets.GetPresetError&gt;</code>, with `result.value` of type <code>[GetPresetResponse](src/models/get-preset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPresets(request?: Presets.ListPresetsRequest, options?: RequestOptions): ApiPromise&lt;ListPresetsResponse, Presets.ListPresetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array of up to twenty of your presets. This will return the presets themselves, not just a list of them. To retrieve the next twenty presets, use the nextToken string returned with the array.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.presets.listPresets();
  // TODO: Handle 'response' of type ListPresetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Presets.ListPresetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.presets.listPresets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPresetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>category?</code> | <code>string</code> | Optionally, specify a preset category to limit responses to only presets from that category. |
| <code>listBy?</code> | <code>[ListBy](src/models/list-by.ts)</code> | Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name. |
| <code>maxResults?</code> | <code>number</code> | Optional. Number of presets, up to twenty, that will be returned at one time |
| <code>nextToken?</code> | <code>string</code> | Use this string, provided with the response to a previous request, to request the next batch of presets. |
| <code>order?</code> | <code>[Order](src/models/order.ts)</code> | Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.presets.listPresets(request)`

- **OnSuccess**: <code>[ListPresetsResponse](src/models/list-presets-response.ts)</code>
- **OnError**: throws <code>[Presets.ListPresetsError](src/resources/presets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.presets.listPresets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPresetsResponse, Presets.ListPresetsError&gt;</code>, with `result.value` of type <code>[ListPresetsResponse](src/models/list-presets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePreset(request: Presets.UpdatePresetRequest, options?: RequestOptions): ApiPromise&lt;UpdatePresetResponse, Presets.UpdatePresetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modify one of your existing presets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.presets.updatePreset({ name: "some example string" });
  // TODO: Handle 'response' of type UpdatePresetResponse
} catch (err) {
  // TODO: Handle 'err' of type Presets.UpdatePresetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.presets.updatePreset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePresetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the preset you are modifying. |
| <code>body?</code> | <code>[Presets2017829RequestUpdatePreset](src/models/presets2017829-request-update-preset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.presets.updatePreset(request)`

- **OnSuccess**: <code>[UpdatePresetResponse](src/models/update-preset-response.ts)</code>
- **OnError**: throws <code>[Presets.UpdatePresetError](src/resources/presets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.presets.updatePreset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePresetResponse, Presets.UpdatePresetError&gt;</code>, with `result.value` of type <code>[UpdatePresetResponse](src/models/update-preset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Queues

> Source: [Queues](src/resources/queues.ts)

<details>
<summary><code>createQueue(request?: Queues.CreateQueueRequest, options?: RequestOptions): ApiPromise&lt;CreateQueueResponse, Queues.CreateQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new transcoding queue. For information about queues, see Working With Queues in the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.createQueue();
  // TODO: Handle 'response' of type CreateQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.CreateQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.createQueue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Queues2017829Request](src/models/queues2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.createQueue(request)`

- **OnSuccess**: <code>[CreateQueueResponse](src/models/create-queue-response.ts)</code>
- **OnError**: throws <code>[Queues.CreateQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.createQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateQueueResponse, Queues.CreateQueueError&gt;</code>, with `result.value` of type <code>[CreateQueueResponse](src/models/create-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQueue(request: Queues.DeleteQueueRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Queues.DeleteQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently delete a queue you have created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.deleteQueue({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Queues.DeleteQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.deleteQueue({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the queue that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.deleteQueue(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Queues.DeleteQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.deleteQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Queues.DeleteQueueError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueue(request: Queues.GetQueueRequest, options?: RequestOptions): ApiPromise&lt;GetQueueResponse, Queues.GetQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the JSON for a specific queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.getQueue({ name: "some example string" });
  // TODO: Handle 'response' of type GetQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.GetQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.getQueue({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the queue that you want information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.getQueue(request)`

- **OnSuccess**: <code>[GetQueueResponse](src/models/get-queue-response.ts)</code>
- **OnError**: throws <code>[Queues.GetQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.getQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueueResponse, Queues.GetQueueError&gt;</code>, with `result.value` of type <code>[GetQueueResponse](src/models/get-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueues(request?: Queues.ListQueuesRequest, options?: RequestOptions): ApiPromise&lt;ListQueuesResponse, Queues.ListQueuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a JSON array of up to twenty of your queues. This will return the queues themselves, not just a list of them. To retrieve the next twenty queues, use the nextToken string returned with the array.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.listQueues();
  // TODO: Handle 'response' of type ListQueuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.ListQueuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.listQueues().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listBy?</code> | <code>[ListByAwsElementalMediaConvertQueuesApi](src/models/list-by-aws-elemental-media-convert-queues-api.ts)</code> | Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date. |
| <code>maxResults?</code> | <code>number</code> | Optional. Number of queues, up to twenty, that will be returned at one time. |
| <code>nextToken?</code> | <code>string</code> | Use this string, provided with the response to a previous request, to request the next batch of queues. |
| <code>order?</code> | <code>[Order](src/models/order.ts)</code> | Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.listQueues(request)`

- **OnSuccess**: <code>[ListQueuesResponse](src/models/list-queues-response.ts)</code>
- **OnError**: throws <code>[Queues.ListQueuesError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.listQueues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueuesResponse, Queues.ListQueuesError&gt;</code>, with `result.value` of type <code>[ListQueuesResponse](src/models/list-queues-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQueue(request: Queues.UpdateQueueRequest, options?: RequestOptions): ApiPromise&lt;UpdateQueueResponse, Queues.UpdateQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modify one of your existing queues.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.updateQueue({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.UpdateQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.updateQueue({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the queue that you are modifying. |
| <code>body?</code> | <code>[Queues2017829RequestUpdateQueue](src/models/queues2017829-request-update-queue.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.updateQueue(request)`

- **OnSuccess**: <code>[UpdateQueueResponse](src/models/update-queue-response.ts)</code>
- **OnError**: throws <code>[Queues.UpdateQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.updateQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateQueueResponse, Queues.UpdateQueueError&gt;</code>, with `result.value` of type <code>[UpdateQueueResponse](src/models/update-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the tags for a MediaConvert resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ arn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to list tags for. To get the ARN, send a GET request with the resource name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request?: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add tags to a MediaConvert queue, preset, job, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-mediaconvert-resources.html.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Tags2017829RequestTagResource](src/models/tags2017829-request-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove tags from a MediaConvert queue, preset, job, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-mediaconvert-resources.html.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({ arn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.untagResource({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to remove tags from. To get the ARN, send a GET request with the resource name. |
| <code>body?</code> | <code>[Tags2017829Request](src/models/tags2017829-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMediaconvertError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

