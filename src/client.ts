import { isHeaderSafe, secretKeyCaller, withShopperIp } from "./caller";
import { isRecord } from "./casing";
import { invalidArgument } from "./errors";
import { returnSession, type ReturnSession } from "./return-session";
import { createSend, type TransportOptions } from "./transport";
import type * as T from "./types";

export interface ReturnsClientOptions extends TransportOptions {
  /** The store's secret key. Server only. */
  secretKey: string;
  /** Where the API is served, such as `https://returns.example.com`. */
  baseUrl: string;
  /** Replaces the global `fetch`. It must honour `init.signal`, or `timeoutMs` does nothing. */
  fetch?: typeof fetch;
  /** Per request, 30000 by default. */
  timeoutMs?: number;
}

export interface Shopper {
  /** The store's public settings. Needs no session. */
  getConfiguration(): Promise<T.ConfigurationResult>;
  /**
   * Verifies the shopper against one order. Keep `session.token` on your server, for that shopper
   * only; it expires at `session.expiresAt`. Creates nothing.
   */
  lookup(input: T.LookupInput): Promise<T.LookupResult>;
  /** Continues with a token from `lookup` or `startReturn`. */
  withSession(sessionToken: string): ReturnSession;
}

export interface ReturnsClient {
  /**
   * Required before any call, once per incoming request. `ip` is the shopper's own public address as
   * your hosting provider reports it (for example `CF-Connecting-IP` on Cloudflare). Never read it
   * from a header or field the browser can set, and never send your server's address.
   */
  forShopper(shopper: { ip: string }): Shopper;
}

export function createReturnsClient(options: ReturnsClientOptions): ReturnsClient {
  if (!isRecord(options)) throw invalidArgument("createReturnsClient needs { secretKey, baseUrl }.");
  const caller = secretKeyCaller(options.secretKey);
  const sendAs = createSend(options);

  return {
    forShopper(shopper) {
      const send = sendAs(withShopperIp(caller, shopper?.ip));
      const data = async <R>(call: Parameters<typeof send>[0]) => (await send<R>(call)).data;
      return {
        getConfiguration: () => data({ operation: "getConfiguration", path: "/configuration" }),

        lookup: (input) => data({ operation: "createSession", path: "/sessions", input }),

        withSession(sessionToken) {
          if (!isHeaderSafe(sessionToken)) {
            throw invalidArgument("withSession needs the session token from lookup or startReturn.");
          }
          return returnSession(send, sessionToken);
        },
      };
    },
  };
}
