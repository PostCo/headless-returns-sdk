export {
  createBrowserReturnsClient,
  createReturnsClient,
  type BrowserReturnsClient,
  type BrowserReturnsClientOptions,
  type ReturnsClient,
  type ReturnsClientOptions,
  type Customer,
} from "./client";
export { type BrowserReturnSession, type ReturnSession } from "./return-session";
export {
  isPostcoReturnsError,
  PostcoReturnsError,
  type PostcoReturnsErrorCode,
  type PostcoReturnsErrorType,
} from "./errors";
export {
  isKnownAction,
  type KnownNextAction,
  type KnownNextActionKind,
  type NextAction,
  type NextActionOf,
  type UnknownNextAction,
} from "./next-action";
export { unsupportedInputs } from "./required-inputs";
export { API_VERSION } from "./version";
export type * from "./types";
