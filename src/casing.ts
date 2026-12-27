import { NEXT_ACTION_KINDS } from "./generated/runtime";
import type { NextAction, UnknownNextAction } from "./next-action";

export type CamelKey<K> = K extends `${infer Head}_${infer Tail}` ? `${Head}${Capitalize<CamelKey<Tail> & string>}` : K;

/** Keys that hold a next action, or a list of them, wherever they appear in an answer. */
type ActionKey = "next_action" | "actions";

/** Where the contract names the kinds a field can hold, the type keeps them, plus `unknown` for a step
 * PostCo adds later. Elsewhere it is any kind. */
type AsAction<V> = V extends readonly (infer E)[]
  ? AsAction<E>[]
  : V extends { kind: infer Kind }
    ? string extends Kind
      ? NextAction
      : Camelize<V> | UnknownNextAction
    : Camelize<V>;

/** A wire type with camelCase keys. Values, including enum strings, stay as the API sends them. */
export type Camelize<T> = T extends readonly (infer E)[]
  ? Camelize<E>[]
  : T extends object
    ? { [K in keyof T as CamelKey<K>]: K extends ActionKey ? AsAction<T[K]> : Camelize<T[K]> }
    : T;

const ACTION_KEYS: ReadonlySet<string> = new Set<ActionKey>(["next_action", "actions"]);
const KNOWN_KINDS: ReadonlySet<string> = new Set(NEXT_ACTION_KINDS);

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export const camel = (key: string) => key.replace(/_([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());
const snake = (key: string) => key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

export function fromWire(value: unknown, holdsAction = false): unknown {
  if (Array.isArray(value)) return value.map((entry) => fromWire(entry, holdsAction));
  if (!isRecord(value)) return value;
  const result = Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [camel(key), fromWire(entry, ACTION_KEYS.has(key))]),
  );
  const { kind } = result;
  if (!holdsAction || typeof kind !== "string" || KNOWN_KINDS.has(kind)) return result;
  return { ...result, kind: "unknown", rawKind: kind };
}

export function toWire(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(toWire);
  if (!isRecord(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([key, entry]) => [snake(key), toWire(entry)]));
}
