import { PostcoReturnsError } from "./errors";
import { inputWith, pageNumber, pathSegment } from "./input";
import type { Call, Send } from "./transport";
import type * as T from "./types";

/**
 * One customer's journey with one session token. Writes take the return's current `revision` and answer
 * with a new snapshot in `return`; use its `revision` for the next write. No write is ever sent twice.
 * `return.nextAction` names the next step of the whole journey.
 */
export interface BrowserReturnSession {
  /**
   * Creates the order's draft, or reopens it. The answer carries a new session token. If it times out,
   * call it again on this object: it reopens the draft the first call may have made.
   */
  startReturn(input?: T.StartReturnInput): Promise<T.StartReturnResult>;
  getReturn(returnId: string): Promise<T.ReturnResult>;
  /** The store's order questions, asked before choosing items. */
  getReturnQuestions(returnId: string): Promise<T.QuestionsResult>;
  answerReturnQuestions(returnId: string, input: T.AnswerReturnQuestionsInput): Promise<T.QuestionsResult>;
  /** Five order lines a page. Pass `items.nextPage` as `page` until it is null. */
  listItems(returnId: string, options?: { page?: number }): Promise<T.ItemsResult>;
  selectItem(returnId: string, input: T.SelectItemInput): Promise<T.ItemResult>;
  getItem(returnId: string, itemId: string): Promise<T.ItemResult>;
  chooseReason(returnId: string, itemId: string, input: T.ChooseReasonInput): Promise<T.ItemResult>;
  /** Answers one stage of an item's questions. */
  answerQuestions(returnId: string, itemId: string, input: T.AnswerQuestionsInput): Promise<T.ItemResult>;
  /** The variants of a replacement product, with what each one costs the customer. */
  listReplacements(returnId: string, itemId: string, input: T.ListReplacementsInput): Promise<T.ReplacementsResult>;
  /** Saves a refund method or a replacement. Anything but `selection.status === "saved"` saved nothing. */
  chooseResolution(returnId: string, itemId: string, input: T.ChooseResolutionInput): Promise<T.SelectionResult>;
  removeItem(returnId: string, input: T.RemoveItemInput): Promise<T.RemoveResult>;
  /** Saves the chosen items to the return and lists the shipping methods for them. */
  prepareShipping(returnId: string, input: T.PrepareShippingInput): Promise<T.PrepareShippingResult>;
  /** Saves the shipping choice and prices the return. */
  priceReturn(returnId: string, input: T.PriceReturnInput): Promise<T.PriceReturnResult>;
  /**
   * Narrow on `submission.status`. Only `submitted` and `already_submitted` mean the request exists. On
   * `stale` with code `quote_changed`, show `submission.quote` and ask the customer again.
   */
  submit(returnId: string, input: T.SubmitInput): Promise<T.SubmitResult>;
  cancel(returnId: string, input: T.CancelInput): Promise<T.CancelResult>;
}

export interface ReturnSession extends BrowserReturnSession {
  /**
   * A ticket for PostCo's hosted card page, for the `mode` and fingerprint a next action names. On
   * `ready`, have the customer's browser POST `ticket` to `destination`. Nothing is charged by this call.
   */
  openCheckout(returnId: string, input: T.OpenCheckoutInput): Promise<T.CheckoutResult>;
}

export function returnSession(send: Send, token: string): ReturnSession;
export function returnSession(send: Send, token: string, runtime: "browser"): BrowserReturnSession;
export function returnSession(send: Send, token: string, runtime?: "browser"): BrowserReturnSession {
  let replaced = false;

  async function call<R>(request: Omit<Call, "session">): Promise<{ status: number; data: R }> {
    if (replaced) {
      throw PostcoReturnsError.from({
        code: "session_replaced",
        type: "usage_error",
        message:
          "startReturn replaced this session token. Save replacementSessionToken and continue with " +
          "customer.withSession(replacementSessionToken).",
      });
    }
    return send<R>({ ...request, session: token });
  }

  const data = async <R>(operation: Call["operation"], path: string, input?: object) =>
    (await call<R>({ operation, path, ...(input !== undefined && { input }) })).data;
  /** For calls that always take input, so leaving it out is reported. */
  const given = async <R>(operation: Call["operation"], path: string, input: object) =>
    data<R>(operation, path, inputWith(input, []));
  const returnPath = (returnId: string) => `/returns/${pathSegment(returnId, "returnId")}`;
  const itemPath = (returnId: string, itemId: string) =>
    `${returnPath(returnId)}/items/${pathSegment(itemId, "itemId")}`;

  const session: BrowserReturnSession = {
    async startReturn(input = {}) {
      const { status, data: started } = await call<{
        session: { token: string; expiresAt: string };
        return: T.Return;
      }>({
        operation: "createReturn",
        path: "/returns",
        input: inputWith(input, []),
        recover: "Call startReturn again on this session: it reopens the draft if one was made.",
      });
      replaced = true;
      return {
        replacementSessionToken: started.session.token,
        expiresAt: started.session.expiresAt,
        created: status === 201,
        return: started.return,
      };
    },

    getReturn: async (returnId) => data("getReturn", returnPath(returnId)),
    getReturnQuestions: async (returnId) => data("listReturnQuestions", `${returnPath(returnId)}/questions`),
    answerReturnQuestions: async (returnId, input) =>
      given("saveReturnQuestions", `${returnPath(returnId)}/questions`, input),
    listItems: async (returnId, options) =>
      data("listItems", `${returnPath(returnId)}/items`, { page: pageNumber(options?.page ?? 1) }),
    selectItem: async (returnId, input) => given("selectItem", `${returnPath(returnId)}/items`, input),
    getItem: async (returnId, itemId) => data("getItem", itemPath(returnId, itemId)),
    chooseReason: async (returnId, itemId, input) => given("saveReason", `${itemPath(returnId, itemId)}/reason`, input),
    answerQuestions: async (returnId, itemId, input) =>
      given("saveAnswers", `${itemPath(returnId, itemId)}/answers`, input),
    listReplacements: async (returnId, itemId, input) =>
      given("listReplacements", `${itemPath(returnId, itemId)}/replacements`, input),
    chooseResolution: async (returnId, itemId, input) =>
      given("saveSelection", `${itemPath(returnId, itemId)}/selection`, input),
    removeItem: async (returnId, input) => given("removeChoice", `${returnPath(returnId)}/remove`, input),
    prepareShipping: async (returnId, input) => given("getShippingMethods", `${returnPath(returnId)}/shipping`, input),
    priceReturn: async (returnId, input) => given("reviewQuote", `${returnPath(returnId)}/quote`, input),
    submit: async (returnId, input) => given("submitReturn", `${returnPath(returnId)}/submit`, input),
    cancel: async (returnId, input) => given("cancelReturn", `${returnPath(returnId)}/cancel`, input),
  };
  if (runtime === "browser") return session;
  const serverSession: ReturnSession = {
    ...session,
    openCheckout: async (returnId, input) => given("startHostedCheckout", `${returnPath(returnId)}/checkout`, input),
  };
  return serverSession;
}
