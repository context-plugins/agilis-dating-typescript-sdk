import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Created in the Ad Portal under Manage API Keys. Shown once; Roll key replaces a lost one. One
   * key per mode (TEST or LIVE).
   *
   * @remarks
   * Unset, it is read from `AGILIS_DATING_API_KEY`.
   */
  readonly apiKey?: SecretProvider | undefined;
};

type ServerOptions = {
  /**
   * Production. TEST or LIVE is chosen by the API key (pk_test_ / pk_live_) and the environment
   * parameter.
   */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
