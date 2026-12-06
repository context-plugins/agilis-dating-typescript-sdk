import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Events } from "./resources/events.js";
import { Offers } from "./resources/offers.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Return codes are in the JSON body (`return_code`). They are scoped to the endpoint: the same code
 * can mean different things on different endpoints, so read each operation's `x-return-codes`.
 *
 * Rate limits: 60 requests a minute per API key, uploads included. Responses carry
 * `X-RateLimit-Limit` and `X-RateLimit-Remaining`; over the limit the API returns 429 with
 * `Retry-After`. Repeated requests with an invalid key are refused for a while with 429 and
 * `Retry-After`. Every bad key returns the same 401 Unauthorised. TEST Offers and Events are
 * deleted 30 days after they end.
 *
 * Human-readable reference: https://www.agilis.dating/api-doc · Markdown:
 * https://www.agilis.dating/api-doc.md
 */
export class AgilisDatingClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #events?: Events;
  #offers?: Offers;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AGILIS_DATING_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AgilisDatingClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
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

  get events(): Events {
    return (this.#events ??= new Events(this.#rawClient, this.#servers, this.#auth));
  }

  get offers(): Offers {
    return (this.#offers ??= new Offers(this.#rawClient, this.#servers, this.#auth));
  }

  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }
}
