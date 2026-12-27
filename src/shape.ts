import { isRecord } from "./casing";
import { SHAPES } from "./generated/runtime";

/** What the contract guarantees about a value: its type, the fields that are always there and, for a
 * `oneOf`, the member its discriminator picks. A string names a shared shape. */
export type Shape =
  | string
  | {
      /** One of these holds. */
      any?: Shape[];
      all?: Shape[];
      type?: string[];
      required?: string[];
      props?: Record<string, Shape>;
      items?: Shape;
      by?: string;
      cases?: Record<string, Shape>;
    };

export interface Operation {
  method: string;
  input: string[];
  answers: Record<string, Shape>;
}

const typeOf = (value: unknown) => (value === null ? "null" : Array.isArray(value) ? "array" : typeof value);

/**
 * The first field that breaks the contract's guarantees, by its wire path. Extra fields and values newer
 * than the SDK pass. Field names are safe to report; values are not.
 */
export function fault(value: unknown, ref: Shape, path = "answer"): string | undefined {
  const shape = typeof ref === "string" ? SHAPES[ref]! : ref;
  if (typeof shape === "string") return fault(value, shape, path);
  if (shape.any) {
    const faults = shape.any.map((member) => fault(value, member, path));
    return faults.every(Boolean) ? faults[0] : undefined;
  }
  if (shape.all) return shape.all.map((member) => fault(value, member, path)).find(Boolean);
  if (shape.type && !shape.type.includes(typeOf(value))) return path;
  if (Array.isArray(value)) {
    const { items } = shape;
    return items && value.map((entry) => fault(entry, items, `${path}[]`)).find(Boolean);
  }
  if (!isRecord(value)) return undefined;
  const missing = shape.required?.find((name) => value[name] === undefined);
  if (missing) return `${path}.${missing}`;
  for (const [name, held] of Object.entries(shape.props ?? {})) {
    if (value[name] === undefined || (value[name] === null && !shape.required?.includes(name))) continue;
    const found = fault(value[name], held, `${path}.${name}`);
    if (found) return found;
  }
  const picked = shape.by === undefined ? undefined : String(value[shape.by]);
  return picked !== undefined && Object.hasOwn(shape.cases ?? {}, picked)
    ? fault(value, shape.cases![picked]!, path)
    : undefined;
}
