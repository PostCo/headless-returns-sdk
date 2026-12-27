import type { components } from "./generated/contract";
import type { CheckoutOutcome, QuoteOutcome, SubmissionOutcome } from "./types";

type Input = components["schemas"]["CheckoutInput"];

/** Item and selection answers list `requiredInputs` instead, which this does not read. */
type Outcome = (QuoteOutcome | SubmissionOutcome | CheckoutOutcome) & { requiredInputs?: never };

/**
 * The required fields a quote, submit or checkout answer asks for that are not in `supported`: what your app
 * can send with the next call. If any, do not follow the answer's `nextAction`, as the same call gets the
 * same answer. An input that does not say `required: false` counts as required.
 */
export function unsupportedInputs(outcome: Outcome, supported: readonly string[]): string[] {
  const inputs: readonly Input[] = ("inputs" in outcome && outcome.inputs) || [];
  return inputs
    .filter((input) => input.required !== false && !supported.includes(input.field))
    .map((input) => input.field);
}
