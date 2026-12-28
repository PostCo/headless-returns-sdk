import { isHeaderSafe, publishableKeyCaller, secretKeyCaller, withShopperIp } from "./caller";
import { isRecord } from "./casing";
import { invalidArgument } from "./errors";
import { returnSession, type BrowserReturnSession, type ReturnSession } from "./return-session";
import { createSend, type Send, type TransportOptions } from "./transport";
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

export interface BrowserReturnsClientOptions extends TransportOptions {
  /** The store's publishable key, starting with `pk_`. */
  publishableKey: string;
}

interface ShopperLookup {
  /** The store's public settings. Needs no session. */
  getConfiguration(): Promise<T.ConfigurationResult>;
  /** Verifies the shopper against one order. The token expires at `session.expiresAt`. Creates nothing. */
  lookup(input: T.LookupInput): Promise<T.LookupResult>;
}

export interface Shopper extends ShopperLookup {
  /** Continues on your server with a token from `lookup` or `startReturn`, for that shopper only. */
  withSession(sessionToken: string): ReturnSession;
}

export interface BrowserReturnsClient extends ShopperLookup {
  /** Continues with a token from `lookup` or `startReturn`. Keep the token private to the current shopper. */
  withSession(sessionToken: string): BrowserReturnSession;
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
      return shopperClient(send, (token) => returnSession(send, token));
    },
  };
}

export function createBrowserReturnsClient(options: BrowserReturnsClientOptions): BrowserReturnsClient {
  if (!isRecord(options)) throw invalidArgument("createBrowserReturnsClient needs { publishableKey, baseUrl }.");
  const caller = publishableKeyCaller(options.publishableKey);
  const send = createSend(options, "omit")(caller);
  return shopperClient(send, (token) => returnSession(send, token, "browser"));
}

function shopperClient<S>(
  send: Send,
  sessionFor: (token: string) => S,
): ShopperLookup & {
  withSession(sessionToken: string): S;
} {
  const data = async <R>(call: Parameters<Send>[0]) => (await send<R>(call)).data;
  return {
    getConfiguration: () => data({ operation: "getConfiguration", path: "/configuration" }),
    lookup: (input) => data({ operation: "createSession", path: "/sessions", input }),
    withSession(sessionToken) {
      if (!isHeaderSafe(sessionToken)) {
        throw invalidArgument("withSession needs the session token from lookup or startReturn.");
      }
      return sessionFor(sessionToken);
    },
  };
}
