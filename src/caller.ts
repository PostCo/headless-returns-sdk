import { isPublicAddress } from "./buyer-ip";
import { invalidArgument, PostcoReturnsError } from "./errors";

export type CallerHeaders = Readonly<Record<string, string>>;

const HEADER_SAFE = /^[\x21-\x7e]+$/;

export const isHeaderSafe = (value: unknown): value is string => typeof value === "string" && HEADER_SAFE.test(value);

function looksLikeBrowser(): boolean {
  const scope = globalThis as {
    window?: unknown;
    document?: unknown;
    importScripts?: unknown;
    navigator?: { product?: string };
  };
  const page = scope.window !== undefined && scope.document !== undefined;
  return page || typeof scope.importScripts === "function" || scope.navigator?.product === "ReactNative";
}

export function secretKeyCaller(secretKey: string): CallerHeaders {
  if (looksLikeBrowser()) {
    throw PostcoReturnsError.from({
      code: "browser_not_allowed",
      type: "usage_error",
      message:
        "The secret key must stay on your server. This looks like a browser or app, where customers can read it. " +
        "Call the SDK from your server and send the browser only what it needs to show.",
    });
  }
  if (!isHeaderSafe(secretKey)) {
    throw invalidArgument("secretKey must be a non-empty string with no spaces or line breaks.");
  }
  if (secretKey.startsWith("pk_")) {
    throw invalidArgument("secretKey is a public app key (pk_...). createReturnsClient needs the store's secret key.");
  }
  return { authorization: `Bearer ${secretKey}` };
}

export function publishableKeyCaller(publishableKey: string): CallerHeaders {
  if (!isHeaderSafe(publishableKey) || !publishableKey.startsWith("pk_") || publishableKey.length === 3) {
    throw invalidArgument("publishableKey must start with pk_ and contain no spaces or line breaks.");
  }
  return { authorization: `Bearer ${publishableKey}` };
}

export function withCustomerIp(caller: CallerHeaders, ip: string): CallerHeaders {
  if (!isPublicAddress(ip)) {
    throw invalidArgument(
      "forCustomer needs the customer's own public IPv4 or IPv6 address, as one value. Take it from your hosting " +
        "provider, never from anything the browser can set. For local development, pass any public test address.",
    );
  }
  return { ...caller, "x-headless-buyer-ip": ip };
}
