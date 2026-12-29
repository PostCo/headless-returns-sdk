/** Every type here is derived from the contract: change that, run `npm run generate`. */
import type { Camelize } from "./casing";
import type { components, operations } from "./generated/contract";

type Schemas = components["schemas"];
type Api<Name extends keyof Schemas> = Camelize<Schemas[Name]>;

type Answered<
  Op extends keyof operations,
  Status extends keyof operations[Op]["responses"],
> = operations[Op]["responses"][Status] extends { content: { "application/json": infer Body } }
  ? Camelize<Body>
  : never;

export type Money = Api<"Money">;
export type Return = Api<"Return">;
export type Configuration = Api<"Configuration">;
export type ReturnableLine = Api<"ReturnableLine">;
export type Item = Api<"Item">;
export type Offer = Api<"Offer">;
export type Requirements = Api<"Requirements">;
export type RequiredInput = Api<"RequiredInput">;
export type SavedChoice = Api<"SavedChoice">;
export type ShippingMethod = Api<"ShippingMethod">;
export type Quote = Api<"Quote">;
export type ReturnProgress = Api<"ReturnProgress">;
export type ReturnPayment = Api<"ReturnPayment">;
export type Answer = Api<"Answer">;

/** The outcomes below are unions: narrow them on `status`. */
export type ShippingOutcome = Api<"ShippingOutcome">;
export type QuoteOutcome = Api<"QuoteOutcome">;
export type SubmissionOutcome = Api<"SubmissionOutcome">;
export type SelectionOutcome = Api<"Selection">;
export type CheckoutOutcome = Api<"HandoffOutcome">;
export type CancellationOutcome = Api<"CancellationOutcome">;

export type ConfigurationResult = Answered<"getConfiguration", 200>;
export type LookupResult = Answered<"createSession", 201>;
export type ReturnResult = Answered<"getReturn", 200>;
export type QuestionsResult = Answered<"listReturnQuestions", 200>;
export type ItemsResult = Answered<"listItems", 200>;
export type ItemResult = Answered<"getItem", 200>;
export type ReplacementsResult = Answered<"listReplacements", 200>;
export type SelectionResult = Answered<"saveSelection", 201>;
export type RemoveResult = Answered<"removeChoice", 200>;
export type PrepareShippingResult = Answered<"getShippingMethods", 200>;
export type PriceReturnResult = Answered<"reviewQuote", 200>;
export type SubmitResult = Answered<"submitReturn", 200>;
export type CheckoutResult = Answered<"startHostedCheckout", 200>;
export type CancelResult = Answered<"cancelReturn", 200>;

export interface StartReturnResult {
  /**
   * Replaces the session token you hold. Save it now: the old token cannot reach this return, and this
   * object refuses further calls. Continue with `customer.withSession(replacementSessionToken)`.
   */
  replacementSessionToken: string;
  expiresAt: string;
  /** False when the order already had a draft and it was reopened. */
  created: boolean;
  return: Return;
}

type CheckoutBody = Camelize<operations["startHostedCheckout"]["requestBody"]["content"]["application/json"]>;

export type LookupInput = Api<"LookupRequest">;
export type StartReturnInput = Api<"CreateReturnRequest">;
export type SelectItemInput = Api<"CreateItemRequest">;
export type ChooseReasonInput = Api<"ReasonRequest">;
export type AnswerQuestionsInput = Api<"AnswersRequest">;
export type AnswerReturnQuestionsInput = Api<"QuestionsRequest">;
export type ListReplacementsInput = Camelize<operations["listReplacements"]["parameters"]["query"]>;
export type ChooseResolutionInput = Api<"SelectionRequest">;
export type RemoveItemInput = Api<"RemoveRequest">;
export type PrepareShippingInput = Api<"ShippingRequest">;
export type PriceReturnInput = Api<"QuoteRequest">;
export type SubmitInput = Api<"SubmitRequest">;
/** Every mode but `instant_only` needs a `quoteFingerprint`. */
export type OpenCheckoutInput = CheckoutBody;
export type CancelInput = Api<"CancelRequest">;
