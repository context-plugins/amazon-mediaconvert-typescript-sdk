import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobsQueryFilterSchema, type JobsQueryFilter } from "./jobs-query-filter.js";
import {
  orderAwsElementalMediaConvertOperationsApiSchema,
  type OrderAwsElementalMediaConvertOperationsApi,
} from "./order-aws-elemental-media-convert-operations-api.js";

export type JobsQueries2017829Request = {
  /** Optional. Provide an array of JobsQueryFilters for your StartJobsQuery request. */
  filterList?: JobsQueryFilter[];
  /** Optional. Number of jobs, up to twenty, that will be included in the jobs query. */
  maxResults?: number;
  /** Use this string to request the next batch of jobs matched by a jobs query. */
  nextToken?: string;
  /**
   * Optional. When you request lists of resources, you can specify whether they are sorted in
   * ASCENDING or DESCENDING order. Default varies by resource.
   */
  order?: OrderAwsElementalMediaConvertOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobsQueries2017829RequestSchema: Schema<JobsQueries2017829Request> =
  s.object<JobsQueries2017829Request>(
    {
      filterList: s.optional(s.array(s.lazy(() => jobsQueryFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      order: s.optional(s.lazy(() => orderAwsElementalMediaConvertOperationsApiSchema)),
      _keysMap: {
        filterList: "FilterList",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        order: "Order",
      },
    },
    { additionalProperties: s.json() },
  );
