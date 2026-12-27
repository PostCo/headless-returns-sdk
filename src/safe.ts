/**
 * What may be copied from an answer into an error. Each value must look like the one thing its field
 * holds and must not repeat anything secret this call sent, so free text and echoes are dropped.
 */

/** Codes, steps, kinds, methods and field names. No digits, so no order, phone or account number. */
const WORD = /^[A-Za-z][A-Za-z_-]{0,63}$/;
/** A signed reference: data, two dashes, a hex digest. */
const REFERENCE = /^[A-Za-z0-9_=-]{1,1024}--[0-9a-f]{32,128}$/;
const FINGERPRINT = /^[0-9a-f]{32}$/;
const REQUEST_ID = /^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;
const SYSTEM_CODE = /^[A-Z][A-Z0-9_]{2,63}$/;
const ROW_ID = /^[1-9]\d{0,17}$/;

export function safeReader(secrets: readonly string[]) {
  const read = (pattern: RegExp) => (value: unknown) =>
    typeof value === "string" && pattern.test(value) && !secrets.some((secret) => value.includes(secret))
      ? value
      : undefined;
  return {
    word: read(WORD),
    reference: read(REFERENCE),
    fingerprint: read(FINGERPRINT),
    number: read(ROW_ID),
    requestId: read(REQUEST_ID),
    systemCode: read(SYSTEM_CODE),
  };
}

export type SafeReader = ReturnType<typeof safeReader>;
