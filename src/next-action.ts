import type { CamelKey, Camelize } from "./casing";
import type { components } from "./generated/contract";
import type { NEXT_ACTION_FIELDS, NEXT_ACTION_KINDS, NEXT_ACTION_SCHEMAS } from "./generated/runtime";

export type KnownNextActionKind = (typeof NEXT_ACTION_KINDS)[number];

type Fields = Omit<Camelize<components["schemas"]["NextAction"]>, "kind">;
type Table = typeof NEXT_ACTION_FIELDS;

type Listed<Kind, Which extends "required" | "optional"> = Kind extends keyof Table
  ? CamelKey<Table[Kind][Which][number]> & keyof Fields
  : never;

/** Kinds whose fields depend on each other have a schema of their own. */
type Shaped = typeof NEXT_ACTION_SCHEMAS;

/** One kind with the fields the contract says it carries: some always, some depending on the answer. */
export type NextActionOf<Kind extends KnownNextActionKind> = Kind extends keyof Shaped
  ? Camelize<components["schemas"][Shaped[Kind]]>
  : { kind: Kind } & Required<Pick<Fields, Listed<Kind, "required">>> & Pick<Fields, Listed<Kind, "optional">>;

export type KnownNextAction = { [Kind in KnownNextActionKind]: NextActionOf<Kind> }[KnownNextActionKind];

/** A step this SDK version does not know. `rawKind` is what the API sent. */
export type UnknownNextAction = { kind: "unknown"; rawKind: string };

/** What the API says the customer can do next. Switch on `kind`. */
export type NextAction = KnownNextAction | UnknownNextAction;

export function isKnownAction(action: NextAction): action is KnownNextAction {
  return action.kind !== "unknown";
}
