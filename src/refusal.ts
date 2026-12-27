import { fromWire, isRecord } from "./casing";
import { apiCode, PostcoReturnsError, type PostcoReturnsErrorType } from "./errors";
import { ERROR_TYPES, NEXT_ACTION_FIELDS, NEXT_ACTION_KINDS } from "./generated/runtime";
import type { NextAction } from "./next-action";
import type { SafeReader } from "./safe";
import { fault } from "./shape";
import type { Return } from "./types";

export interface RawAnswer {
  status: number;
  requestId: string | null;
  retryAfter: string | null;
  /** Null when the body was over the size limit and was not kept. */
  text: string | null;
}

const API_TYPES: ReadonlySet<string> = new Set(ERROR_TYPES);

/** A proxy or load balancer in front of the API answers these without the API's error body. */
const FROM_A_GATEWAY = {
  429: { code: "rate_limit_exceeded", type: "rate_limit_error" },
  503: { code: "temporarily_unavailable", type: "api_error" },
} as const;

const HTTP_DATE = /^[A-Za-z]{3}, \d{2} [A-Za-z]{3} \d{4} \d{2}:\d{2}:\d{2} GMT$/;

function retryAfterSeconds(value: string | null): number | undefined {
  if (value === null) return undefined;
  if (/^\d{1,6}$/.test(value)) return Number(value);
  if (!HTTP_DATE.test(value)) return undefined;
  const wait = Math.ceil((Date.parse(value) - Date.now()) / 1000);
  return Number.isNaN(wait) ? undefined : Math.max(0, wait);
}

const word = (value: unknown, safe: SafeReader) => safe.word(value);

/** How each next action field may be copied. `message` is free text, so it has no entry. */
const COPY: Record<string, (value: unknown, safe: SafeReader) => unknown> = {
  step: word,
  code: word,
  method: word,
  mode: word,
  stage: (value) => ([1, 2, 3, 4].includes(value as number) ? value : undefined),
  item_id: (value, safe) => safe.reference(value),
  shipping_method_id: (value, safe) => safe.number(value),
  quote_fingerprint: (value, safe) => safe.fingerprint(value),
  confirmations: (value, safe) => (Array.isArray(value) ? value.map(safe.word).filter(Boolean) : undefined),
};

/** The next action rebuilt from the fields its kind carries, or nothing if one it needs cannot be kept. */
function nextActionOf(value: unknown, safe: SafeReader): NextAction | undefined {
  if (!isRecord(value)) return undefined;
  const kind = safe.word(value.kind);
  if (!kind) return undefined;
  const known = (NEXT_ACTION_KINDS as readonly string[]).includes(kind);
  const carried: { required: readonly string[]; optional: readonly string[] } | undefined =
    NEXT_ACTION_FIELDS[kind as keyof typeof NEXT_ACTION_FIELDS];
  const names = known ? [...(carried?.required ?? []), ...(carried?.optional ?? [])] : [];
  const kept: Record<string, unknown> = { kind };
  for (const name of names) {
    const copied = COPY[name]?.(value[name], safe);
    if (copied !== undefined) kept[name] = copied;
  }
  return fault(kept, "NextAction") ? undefined : (fromWire(kept, true) as NextAction);
}

/** Only a snapshot that holds what the contract promises is handed on. */
function currentReturnOf(value: unknown): Return | undefined {
  return fault(value, "Return") ? undefined : (fromWire(value) as Return);
}

function errorObject(text: string | null): Record<string, unknown> {
  try {
    const body: unknown = JSON.parse(text ?? "");
    return isRecord(body) && isRecord(body.error) ? body.error : {};
  } catch {
    return {};
  }
}

export function refusal(answer: RawAnswer, write: boolean, safe: SafeReader): PostcoReturnsError {
  const { status } = answer;
  const error = errorObject(answer.text);
  const rawCode = safe.word(error.code);
  const gateway = error.code === undefined ? FROM_A_GATEWAY[status as keyof typeof FROM_A_GATEWAY] : undefined;
  const code = gateway?.code ?? (error.code === undefined ? "bad_response" : apiCode(rawCode ?? ""));
  const type = typeof error.type === "string" && API_TYPES.has(error.type) ? error.type : gateway?.type;
  const named = rawCode ?? gateway?.code;

  return PostcoReturnsError.from({
    code,
    rawCode,
    type: (type as PostcoReturnsErrorType | undefined) ?? (status >= 500 ? "api_error" : "response_error"),
    message: `The API refused the request (HTTP ${status}${named ? `, ${named}` : ""}).`,
    status,
    retryAfterSeconds: retryAfterSeconds(answer.retryAfter),
    requestId: safe.requestId(answer.requestId),
    // 408 and 499 mean the other side gave up waiting, which says nothing about the write.
    writeMayHaveHappened: write && (status >= 500 || status === 408 || status === 499),
    param: safe.word(error.param),
    reason: safe.word(error.reason),
    nextAction: nextActionOf(error.next_action, safe),
    currentReturn: currentReturnOf(error.return),
  });
}
