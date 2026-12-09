import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Certificates } from "./resources/certificates.js";
import { Endpoints } from "./resources/endpoints.js";
import { JobTemplates } from "./resources/job-templates.js";
import { Jobs } from "./resources/jobs.js";
import { Operations } from "./resources/operations.js";
import { PolicyApi } from "./resources/policy-api.js";
import { Presets } from "./resources/presets.js";
import { Queues } from "./resources/queues.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Elemental MediaConvert. 2 operation(s).
 */
export class AmazonMediaconvertClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #certificates?: Certificates;
  #endpoints?: Endpoints;
  #jobTemplates?: JobTemplates;
  #jobs?: Jobs;
  #operations?: Operations;
  #policyApi?: PolicyApi;
  #presets?: Presets;
  #queues?: Queues;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_MEDIACONVERT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonMediaconvertClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get certificates(): Certificates {
    return (this.#certificates ??= new Certificates(this.#rawClient, this.#servers, this.#auth));
  }

  get endpoints(): Endpoints {
    return (this.#endpoints ??= new Endpoints(this.#rawClient, this.#servers, this.#auth));
  }

  get jobTemplates(): JobTemplates {
    return (this.#jobTemplates ??= new JobTemplates(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policyApi(): PolicyApi {
    return (this.#policyApi ??= new PolicyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get presets(): Presets {
    return (this.#presets ??= new Presets(this.#rawClient, this.#servers, this.#auth));
  }

  get queues(): Queues {
    return (this.#queues ??= new Queues(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
