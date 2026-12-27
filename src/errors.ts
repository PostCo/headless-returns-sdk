import { ERROR_CODES, type ERROR_TYPES } from "./generated/runtime";
import type { NextAction } from "./next-action";
import type { Return } from "./types";

type ApiErrorType = (typeof ERROR_TYPES)[number];

/** `usage_error`, `connection_error` and `response_error` come from the SDK. The rest come from the API. */
export type PostcoReturnsErrorType = ApiErrorType | "usage_error" | "connection_error" | "response_error";

/** A closed list, so a misspelt comparison does not compile. */
export type PostcoReturnsErrorCode =
  // raised by the SDK itself
  | "invalid_argument"
  | "browser_not_allowed"
  | "session_replaced"
  | "network_error"
  | "timeout"
  | "bad_response"
  // answered by the API
  | (typeof ERROR_CODES)[number]
  | "unknown";

const KNOWN_API_CODES: ReadonlySet<string> = new Set(ERROR_CODES);

export function apiCode(word: string): PostcoReturnsErrorCode {
  return KNOWN_API_CODES.has(word) ? (word as PostcoReturnsErrorCode) : "unknown";
}

interface Details {
  code: PostcoReturnsErrorCode;
  type: PostcoReturnsErrorType;
  message: string;
  rawCode?: string | undefined;
  systemCode?: string | undefined;
  status?: number | undefined;
  retryAfterSeconds?: number | undefined;
  requestId?: string | undefined;
  writeMayHaveHappened?: boolean | undefined;
  param?: string | undefined;
  reason?: string | undefined;
  nextAction?: NextAction | undefined;
  currentReturn?: Return | undefined;
}

/**
 * Every failure the SDK throws. Messages are written by the SDK and no field carries a key, session
 * token, email, order, address or the API's free text, so the whole error is safe to log.
 */
export class PostcoReturnsError extends Error {
  override readonly name = "PostcoReturnsError";
  readonly code: PostcoReturnsErrorCode;
  readonly type: PostcoReturnsErrorType;
  /** The API's own word for the error. Read it when `code` is `unknown`. */
  readonly rawCode: string | undefined;
  /** The runtime's word for a network failure, such as `ECONNREFUSED`, where it gives one. */
  readonly systemCode: string | undefined;
  /** HTTP status, absent when no answer arrived. */
  readonly status: number | undefined;
  readonly retryAfterSeconds: number | undefined;
  /** The API's `X-Request-Id`. Quote it when asking PostCo for help. */
  readonly requestId: string | undefined;
  /**
   * True when a write got no clear answer, so it may or may not be saved. Read the return before
   * doing anything else. The SDK never sends a write twice.
   */
  readonly writeMayHaveHappened: boolean;
  /** The request field or header the API refused. */
  readonly param: string | undefined;
  /** Why an order cannot be returned, on `order_not_eligible`. */
  readonly reason: string | undefined;
  /** What the API says to do next, on refusals that have a way forward. */
  readonly nextAction: NextAction | undefined;
  /**
   * The return as it stands now, on `stale_revision`: show the change and use its `revision` without a
   * second read. It is left out when the error is logged or serialised, since it names the order.
   */
  declare readonly currentReturn: Return | undefined;

  private constructor(details: Details) {
    super(details.message);
    this.code = details.code;
    this.type = details.type;
    this.rawCode = details.rawCode;
    this.systemCode = details.systemCode;
    this.status = details.status;
    this.retryAfterSeconds = details.retryAfterSeconds;
    this.requestId = details.requestId;
    this.writeMayHaveHappened = details.writeMayHaveHappened ?? false;
    this.param = details.param;
    this.reason = details.reason;
    this.nextAction = details.nextAction;
    Object.defineProperty(this, "currentReturn", { value: details.currentReturn });
  }

  /** @internal */
  static from(details: Details): PostcoReturnsError {
    return new PostcoReturnsError(details);
  }
}

/** Also true for an error from a second copy of this package, where `instanceof` is not. */
export function isPostcoReturnsError(error: unknown): error is PostcoReturnsError {
  return error instanceof Error && error.name === "PostcoReturnsError";
}

export function invalidArgument(message: string): PostcoReturnsError {
  return PostcoReturnsError.from({ code: "invalid_argument", type: "usage_error", message });
}
