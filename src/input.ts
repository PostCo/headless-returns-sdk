/** Checks on what a caller passes in, so a mistake is reported before anything is sent. */
import { isWellFormed } from "./body";
import { isRecord } from "./casing";
import { invalidArgument } from "./errors";

/** The input object, with each field the contract requires present. The API checks what they hold. */
export function inputWith(input: unknown, fields: readonly string[]): Record<string, unknown> {
  if (!isRecord(input)) throw invalidArgument("This call needs an input object.");
  const missing = fields.find((field) => input[field] === undefined || input[field] === null || input[field] === "");
  if (missing) throw invalidArgument(`This call needs ${missing}.`);
  return input;
}

export function pathSegment(value: string, name: string): string {
  if (typeof value !== "string" || value === "" || value === "." || value === ".." || !isWellFormed(value)) {
    throw invalidArgument(`${name} must be a value a response gave you.`);
  }
  return encodeURIComponent(value);
}

export function pageNumber(page: number): string {
  if (!Number.isInteger(page) || page < 1) throw invalidArgument("page must be a whole number from 1.");
  return String(page);
}
