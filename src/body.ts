import { toWire } from "./casing";
import { invalidArgument } from "./errors";

/**
 * The most an answer may hold. The largest recorded answer is under 3 kB and every list is one order's
 * lines, so 1 MB (also what PostCo's own client allows) is far above a real one and stops a runaway.
 */
export const MAX_ANSWER_BYTES = 1_000_000;

const LONE_SURROGATE = /\p{Surrogate}/u;

/** A request body as it goes on the wire, with the strings in it that an error must not repeat. */
export function encodeBody(body: object): { text: string; strings: string[] } {
  const strings: string[] = [];
  try {
    const text = JSON.stringify(toWire(body), (key, value: unknown) => {
      if (typeof value !== "string") return value;
      if (LONE_SURROGATE.test(value)) throw new Error("broken text");
      // `method` is a fixed word such as `original_payment_method`, which answers may rightly name.
      if (key !== "method" && value.length >= 4) strings.push(value);
      return value;
    });
    return { text, strings };
  } catch {
    throw invalidArgument("The input cannot be sent: it holds a BigInt, a circular reference or broken Unicode.");
  }
}

export const isWellFormed = (value: string) => !LONE_SURROGATE.test(value);

/** The answer's text, or null once it passes the limit. The rest is not read. */
export async function readAnswer(response: Response): Promise<string | null> {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_ANSWER_BYTES) {
      reader.cancel().catch(() => undefined);
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}
