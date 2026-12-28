import { encodeBody, readAnswer } from "./body";
import type { CallerHeaders } from "./caller";
import { fromWire, isRecord, toWire } from "./casing";
import { invalidArgument, PostcoReturnsError } from "./errors";
import { refusal, type RawAnswer } from "./refusal";
import { safeReader } from "./safe";
import { OPERATIONS } from "./generated/runtime";
import { inputWith } from "./input";
import { fault, type Operation } from "./shape";
import { API_VERSION } from "./version";

export interface TransportOptions {
  baseUrl: string;
  fetch?: typeof fetch;
  timeoutMs?: number;
}

export interface Call {
  /** The contract's `operationId`, which gives the method, the input it needs and what it answers. */
  operation: keyof typeof OPERATIONS;
  path: string;
  /** Sent as the body of a POST and as the query of a GET. */
  input?: object;
  session?: string;
  /** What to do when a write got no answer, where reading the return is not it. */
  recover?: string;
}

export type Send = <T>(call: Call) => Promise<{ status: number; data: T }>;

const PREFIX = "/headless/v1";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);
/** The longest delay a timer takes. Longer ones fire at once or throw. */
const MAX_TIMEOUT_MS = 2_147_483_647;
const READ_IT_FIRST = "The change may or may not be saved; read the return before anything else.";

function apiRoot(baseUrl: string): string {
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    throw invalidArgument("baseUrl must be an absolute URL, such as https://returns.example.com");
  }
  const secure = url.protocol === "https:" || (url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname));
  if (!secure || url.username || url.password || url.search || url.hash) {
    throw invalidArgument("baseUrl must use https (http only for localhost) with no credentials, query or fragment.");
  }
  const path = url.pathname.replace(/\/+$/, "");
  return url.origin + (path.endsWith(PREFIX) ? path : path + PREFIX);
}

/** The runtime's name for a network failure, often one level down on `cause`. */
function systemCodeOf(error: unknown): unknown {
  if (!isRecord(error)) return undefined;
  return (isRecord(error.cause) ? error.cause.code : undefined) ?? error.code;
}

function queryOf(input: Record<string, unknown>): string {
  const entries = Object.entries(toWire(input) as Record<string, string | undefined>);
  return `?${new URLSearchParams(entries.filter((entry): entry is [string, string] => entry[1] !== undefined))}`;
}

export function createSend(options: TransportOptions, credentials?: "omit"): (caller: CallerHeaders) => Send {
  const root = apiRoot(options.baseUrl);
  const timeoutMs = options.timeoutMs ?? 30_000;
  const doFetch = options.fetch ?? ((input: string, init: RequestInit) => fetch(input, init));
  if (typeof doFetch !== "function") throw invalidArgument("fetch must be a function.");
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > MAX_TIMEOUT_MS) {
    throw invalidArgument(`timeoutMs must be a whole number of milliseconds from 1 to ${MAX_TIMEOUT_MS}.`);
  }

  return (caller) =>
    async <T>(call: Call) => {
      const { method, input: needs, answers }: Operation = OPERATIONS[call.operation];
      // Looking an order up creates nothing, so it is the one POST that is not a write.
      const write = method === "POST" && call.operation !== "createSession";
      const input = needs.length || call.input !== undefined ? inputWith(call.input, needs) : undefined;
      const sends = method === "POST" ? input : undefined;
      const query = method === "GET" && input ? queryOf(input) : "";
      const headers: Record<string, string> = {
        ...caller,
        accept: "application/json",
        "x-headless-version": API_VERSION,
      };
      if (call.session !== undefined) headers["x-headless-session"] = call.session;
      const body = sends === undefined ? undefined : encodeBody(sends);
      if (body) headers["content-type"] = "application/json";
      const secrets = [headers.authorization?.split(" ")[1], call.session, headers["x-headless-buyer-ip"]];
      const safe = safeReader([...secrets.filter((secret) => secret !== undefined), ...(body?.strings ?? [])]);

      const signal = AbortSignal.timeout(timeoutMs);
      let answer: RawAnswer;
      try {
        const response = await doFetch(root + call.path + query, {
          method,
          headers,
          body: body?.text,
          ...(credentials && { credentials }),
          // Following a redirect would hand the credential to wherever it points.
          redirect: "manual",
          signal,
        });
        answer = {
          status: response.status,
          requestId: response.headers.get("x-request-id"),
          retryAfter: response.headers.get("retry-after"),
          text: await readAnswer(response),
        };
      } catch (error) {
        const timedOut = signal.aborted;
        const outcome = write ? ` ${call.recover ?? READ_IT_FIRST}` : "";
        throw PostcoReturnsError.from({
          code: timedOut ? "timeout" : "network_error",
          type: "connection_error",
          message: (timedOut ? "The API did not answer in time." : "The API could not be reached.") + outcome,
          systemCode: timedOut ? undefined : safe.systemCode(systemCodeOf(error)),
          writeMayHaveHappened: write,
        });
      }

      if (answer.status >= 400) throw refusal(answer, write, safe);

      const unreadable = (detail: string) =>
        PostcoReturnsError.from({
          code: "bad_response",
          type: "response_error",
          message: `The API answered HTTP ${answer.status} ${detail}.`,
          status: answer.status,
          requestId: safe.requestId(answer.requestId),
          writeMayHaveHappened: write,
        });
      if (answer.status < 200 || answer.status >= 300) throw unreadable("instead of a result");
      if (answer.text === null) throw unreadable("with a body over 1 MB");
      let parsed: unknown;
      try {
        parsed = JSON.parse(answer.text);
      } catch {
        throw unreadable("with a body that is not JSON");
      }
      const missing = fault(parsed, answers[answer.status] ?? Object.values(answers)[0]!);
      if (missing) throw unreadable(`without a usable ${missing}`);
      return { status: answer.status, data: fromWire(parsed) as T };
    };
}
