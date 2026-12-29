# @postco/headless-returns

Server SDK for PostCo's headless returns API. You draw the screens; PostCo decides what the customer can do
next. The SDK holds no store rules and does no money arithmetic.

It runs on your server (Node 22+, Cloudflare Workers, Deno, Bun) with the store's **secret** key. It refuses to start in a browser. It has
no runtime dependencies and logs nothing.

## Preview limitations

This is `0.1.0-preview.3`, published for early integration work.

- Method names, types and behavior may change before `0.1.0`, including in breaking ways. Pin the exact
  version.
- It has been tested against recorded and made-up API answers, not a live store. Test your own flow end to
  end before customers use it.
- Calling the real API needs an API address and secret key that PostCo gives your store. Installing the
  package gives you neither.
- The package ships without an open source license.

## What works in this preview

- Look up an order with its number and the customer's email or phone, then start or resume a return.
- Answer the store's order questions, pick items, give a reason, and answer an item's questions.
- Refund a piece, or exchange it for another variant of the same product.
- List shipping methods, correct the return address when no method takes it, price and submit.
- Open PostCo's hosted card page when money is due.
- Remove a choice and cancel a submitted return.

## What doesn't yet

Send the customer to your web return center for these:

- **Bank transfer refunds.** PostCo offers them on request only. An answer that needs bank details lists
  `bank_account` in `inputs`. To take them in your own app, ask PostCo; the SDK would add them later.
- Choosing a different product from the catalog, or exchanging in your online store.
- Gift returns, warranty claims, protection and withdrawals.
- Reason photos, the fit step, tracking, labels, documents and editing a submitted return.
- The mobile (public) app key.

## Install

Install the preview directly from this GitHub release with Node.js 22 or later.

```sh
npm install https://github.com/PostCo/headless-returns-sdk/releases/download/0.1.0-preview.3/postco-headless-returns-0.1.0-preview.3.tgz
```

You can also download the archive first and install it locally.

```sh
npm install ./postco-headless-returns-0.1.0-preview.3.tgz
```

The package is ES modules only.

## Try it offline

This runs a refund from order lookup to a submitted return. It needs no account, key or network: a custom
`fetch` inside the script answers every call with made-up data.

```sh
node node_modules/@postco/headless-returns/examples/offline.mjs
```

It shows how the calls fit together. It does not show what your store's API will answer.

## A return against your store

[`examples/refund.mts`](examples/refund.mts) follows each answer's `nextAction` from lookup to a pending
request. Copy it into your project, since Node does not run TypeScript from inside `node_modules`:

```sh
cp node_modules/@postco/headless-returns/examples/refund.mts .
RETURNS_API_URL=https://... RETURNS_SECRET_KEY=... CUSTOMER_IP=8.8.8.8 \
  ORDER=7001 CONTACT=customer@example.com node refund.mts
```

Use your own order number and contact. **It creates a real pending request**, so run it on a test order.
Node 22.18 or later runs TypeScript; on older 22 add `--experimental-strip-types`. The program works on a
fresh order and on one left half done. With `EXCHANGE_SIZE=L` it exchanges instead, and stops at the card
page when one is needed.

## The card page

When `openCheckout` answers `ready`, the customer's browser has to **POST** a form to `destination`, with a
field named `ticket`:

```html
<form method="post" action="{destination}">
  <input type="hidden" name="ticket" value="{ticket}" />
  <button>Continue to payment</button>
</form>
```

The customer comes back to `/#checkout-return` on your storefront, at the address PostCo holds for your
store. **The redirect proves nothing.** Clear the fragment, then call `getReturn` and go by what it says:
`state: "pending_review"` means the request is in. A `draft` with `awaitingPayment` is still waiting on the
card, and `payment.status` says whether you can offer to finish it.

## Following the next action

`nextAction` names the next step. When the answer you just got has one, follow it rather than
`return.nextAction`: the saved return does not know what was just refused or priced, so after a quote it
still says `review_quote`. An error may carry one too.

**Check `inputs` first.** A quote, submit or checkout can ask for the same call again. If
`unsupportedInputs(answer, supported)` returns a field (`supported` is what you can send), send the
customer to the web return center.

| `kind`                                   | Call                                                                   |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| `answer_questions` (`stage`)             | Stage 1: `get`/`answerReturnQuestions`. Later: `answerQuestions`       |
| `choose_items`                           | `listItems`, `selectItem`                                              |
| `finish_item` (`itemId`)                 | `getItem`, then what its `requirements.nextAction` says                |
| `choose_reason`                          | `chooseReason`                                                         |
| `choose_method`                          | `chooseResolution` with one of the item's `offers`                     |
| `choose_replacement`                     | `listReplacements`, `chooseResolution` with a `variantId`              |
| `choose_shipping_method`                 | `prepareShipping`, then `priceReturn`                                  |
| `edit_from_address`                      | `prepareShipping` with the fixed address (below)                       |
| `review_quote`                           | `priceReturn` with `shippingMethodId`, or the one you last quoted with |
| `review_items`                           | `listItems`, then change the piece that can't go on as chosen          |
| `submit_return` (`quoteFingerprint`)     | `submit`, after the customer confirms                                   |
| `open_checkout` (`mode`)                 | `openCheckout` with `mode` and, bar `instant_only`, `quoteFingerprint` |
| `finish_payment`, `pay_balance` (`mode`) | `openCheckout` with `mode` and `getReturn`'s `payment.fingerprint`     |
| `reload_return`                          | `getReturn`, then follow the return                                    |
| `view_status`                            | Show the return                                                        |
| any other                                | See the API reference, or use the web return center                    |

**Order questions:** call `answerReturnQuestions` even when `questions.inputs` is empty, with `answers: []`,
or the step comes back. If its answer has no `nextAction`, follow `return.nextAction`.

**Correcting an address:** `prepareShipping` gives `addressFingerprint` and `fromAddress`. Send back only
`address1`, `address2`, `city`, `province` and `zip`:

- `address1`, `city` and `zip`: always send them. `city` and `zip` may be `null` or `""` where the country
  needs none (Hong Kong has no `zip`).
- `address2` and `province`: leaving one out keeps the saved one; `""` or `null` clears it. A country that
  needs a province, like the US, refuses a blank one. With none saved, `fromAddress.province`
  reads as the country name.

Kinds are open. One newer than your SDK arrives as `kind: "unknown"` with `rawKind`; as the API
contract says, treat it as `view_status`. An answer can also gain a known kind its type does not list, so
keep a `default` branch.

## The customer's address

`forCustomer({ ip })` is required before any call, and throws on a missing or private address.

- Take it from your host: `CF-Connecting-IP` on Cloudflare, `x-real-ip` or the platform's client address
  elsewhere, the socket address if nothing sits in front of your server.
- Never take it from anything the browser can set, such as a form field or the left of `X-Forwarded-For`,
  and never send your server's own. The API limits calls by this address.
- Locally your socket address is private, so pass any public test address.

## Sessions

- `lookup` returns `session.token`, valid until `session.expiresAt` (30 minutes). Keep it on your server
  and give the browser your own HttpOnly cookie.
- `startReturn` **replaces** the token. Save `replacementSessionToken` first: the old session object then
  throws `session_replaced`.
- **If `startReturn` times out** there is no return id to read yet. Call `startReturn` again on the same
  session object: it reopens the draft if the first call made one.
- On `invalid_session`, look the order up again.
- A customer with a draft gets it in `lookup(...).return`. Call `startReturn` to reopen it.
- `lookup(...).conflict === "eu_withdrawal"`: the order has a live withdrawal and `return` is `null`. Don't
  start a return (`eu_withdrawal_exists`); send the customer to the store's withdrawal page.

## Items: pages and resumed drafts

- `listItems` gives five order lines a page, eligible ones first. Pass `items.nextPage` as `page` until it
  is `null`. Unit refs expire after 30 minutes and go stale after every selection or removal.
- `selected` (pieces started, not finished) and `saved` (finished choices) are whole, not paged.
- A started piece's line has no `units`, so carry on from `selected`. `offers` come from `getItem`,
  `chooseReason` or `answerQuestions`, not the list.

## Writing and reading answers

- Keys are camelCase (`nextAction`, `shippingMethodId`). Values are exactly as the API sends them, so
  `requiredContactFields` lists `"first_name"` while you send `contact.firstName`.
- Money is `{ cents, currency }`: an integer in the currency's minor unit. Display it, don't compute with it.
- `quote.balance.direction` is `refund` (the shop pays), `due` (the customer pays, now or later) or `even`.
- Every write takes the return's latest `revision` and answers with a new snapshot in `return`.
  `prepareShipping` and `priceReturn` are writes too.
- Every outcome is a union on `status`: `selection`, `shipping`, `quote`, `replacements`, `submission`,
  `checkout` and `cancellation`. A `200` can mean nothing was saved, so switch on `status` and TypeScript
  shows what each one carries, including which `nextAction` kinds it can have.
- A `submission.status` of `already_submitted` means the request exists: treat it like `submitted`.
- `payment_required`: a card is needed and the customer is still in your app, so open the checkout its
  `nextAction` names. `hosted_continuation`: send them to your store's portal link.

## Errors

Every failure is a `PostcoReturnsError` (`isPostcoReturnsError` narrows one). The whole object is safe to
log: it never holds what you sent or the API's free text.

| Field                  | Meaning                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `code`, `type`         | Branch on `code`. It is a closed list, so a typo does not compile.                  |
| `rawCode`              | The API's own word. Read it when `code` is `"unknown"`, a code newer than your SDK. |
| `status`               | HTTP status, absent if no answer arrived.                                           |
| `retryAfterSeconds`    | Wait this long on `429` or `503`.                                                   |
| `requestId`            | Quote it to PostCo support.                                                         |
| `systemCode`           | Why the network failed, such as `ECONNREFUSED`, where the runtime says.             |
| `writeMayHaveHappened` | The change may be saved. Read the return before doing anything.                     |
| `currentReturn`        | On `stale_revision`, the return as it stands. Left out of logs.                     |
| `nextAction`, `param`  | What to do next, and which field was refused.                                       |

The SDK never retries. In particular:

- **`timeout` or `network_error` after a write:** call `getReturn` before anything else. (`startReturn` is
  the exception, above.) After a submit:
  - any `state` other than `draft` means it went through;
  - a `draft` with `awaitingPayment` is waiting on a card: don't submit again;
  - any other `draft` has not gone through: follow its `nextAction`.
- **`stale_revision` (409):** the return changed elsewhere. Show what changed in `error.currentReturn`,
  then follow its `nextAction` with its `revision`.
- **`submission.status: "stale"` (not an error):** nothing was submitted. With code `quote_changed`, show
  `submission.quote` and go on only after the customer confirms it, with its `fingerprint` and
  `submission.revision`. With `revision_changed`, follow the return's `nextAction`.

Requests time out after `timeoutMs` (30 seconds by default); answers over 1 MB are refused. A custom
`fetch` must honour `init.signal`, or it can hang.

## Version

The SDK sends `X-Headless-Version: 2027-01-01` (`API_VERSION`). Once the API stops supporting it, calls
fail with `version_not_supported`.
