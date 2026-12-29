import { createReturnsClient, unsupportedInputs } from "@postco/headless-returns";
import type { Item, NextAction, Return } from "@postco/headless-returns";

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name}`);
  return value;
}

const WEB = "Continue in the web return center";
/** `inputs` sent with a quote or submit. Checkout sends none. */
const COLLECTS = ["confirm_address"];

async function refund(): Promise<string> {
  const client = createReturnsClient({ secretKey: env("RETURNS_SECRET_KEY"), baseUrl: env("RETURNS_API_URL") });
  // In a web server, take the address from your hosting provider, once per incoming request.
  const customer = client.forCustomer({ ip: env("CUSTOMER_IP") });

  const found = await customer.lookup({ order: env("ORDER"), emailOrPhone: env("CONTACT") });
  if (found.conflict === "eu_withdrawal") return "Send the customer to the store's withdrawal page";

  let token = found.session.token;
  let current: Return;
  if (found.return) {
    current = found.return;
  } else {
    const started = await customer.withSession(token).startReturn();
    token = started.replacementSessionToken; // the old token is finished
    current = started.return;
  }
  const returns = customer.withSession(token);
  const id = current.id;
  const size = process.env.EXCHANGE_SIZE;

  let next: NextAction = current.nextAction;
  let item: Item | undefined;
  let quotedWith: string | undefined; // the shipping method the customer last saw a price for

  for (let turn = 0; turn < 15; turn += 1) {
    const { revision } = current;
    switch (next.kind) {
      case "choose_items": {
        const { items } = await returns.listItems(id);
        const unit = items.lines.find((line) => line.eligible)?.units[0]; // eligible lines come first
        if (!unit) return "Nothing on this order can be returned";
        ({ item, return: current } = await returns.selectItem(id, { revision, unitRef: unit.ref }));
        next = item.requirements.nextAction;
        break;
      }
      case "finish_item": {
        ({ item, return: current } = await returns.getItem(id, next.itemId));
        next = item.requirements.nextAction;
        break;
      }
      case "choose_reason": {
        const reason = item?.requirements.reasons.find((entry) => entry.images === "none" && entry.note === "none");
        if (!item || !reason) return "Every reason needs a photo or a note";
        ({ item, return: current } = await returns.chooseReason(id, item.id, { revision, reasonId: reason.id }));
        next = item.requirements.nextAction;
        break;
      }
      case "choose_method": {
        if (!item) return WEB;
        const method = size ? "same_product" : "original_payment_method";
        const chosen = await returns.chooseResolution(id, item.id, { revision, method });
        current = chosen.return;
        next = chosen.selection.nextAction;
        // Asked to choose again: this order does not offer that method.
        if (next.kind === "choose_method") return `${method} is not offered. ${WEB}`;
        break;
      }
      case "choose_replacement": {
        if (!item || !size) return WEB;
        const listed = await returns.listReplacements(id, item.id, { method: "same_product" });
        current = listed.return;
        // Its next action asks for the same list again, so stop here.
        if (listed.replacements.status === "unavailable") return WEB;
        if (listed.replacements.status !== "ready") {
          next = listed.replacements.nextAction;
          break;
        }
        const variantId = listed.replacements.variants.find((variant) => variant.options?.includes(size))?.id;
        if (!variantId) return `No size ${size} to exchange for`;
        const choice = { revision: current.revision, method: "same_product" as const, variantId };
        const chosen = await returns.chooseResolution(id, item.id, choice);
        current = chosen.return;
        next = chosen.selection.nextAction;
        break;
      }
      case "choose_shipping_method":
      case "review_quote": {
        let shippingMethodId = (next.kind === "review_quote" ? next.shippingMethodId : undefined) ?? quotedWith;
        if (!shippingMethodId) {
          const listed = await returns.prepareShipping(id, { revision });
          current = listed.return;
          if (listed.shipping.status !== "ready") {
            next = listed.shipping.nextAction;
            break;
          }
          const { methods } = listed.shipping;
          shippingMethodId = (methods.find((method) => method.kind === "mail") ?? methods[0])?.id;
          if (!shippingMethodId) return WEB;
        }
        const priced = await returns.priceReturn(id, { revision: current.revision, shippingMethodId });
        current = priced.return;
        const { quote } = priced;
        if (unsupportedInputs(quote, COLLECTS).length) return WEB;
        if (quote.status !== "ready" && quote.status !== "payment_required") return `Quote: ${quote.status}`;
        const words = { refund: "The customer gets back", even: "Nothing to pay", due: "The customer owes" };
        console.log(words[quote.quote.balance.direction], quote.quote.balance.amount);
        // In your storefront, show that and go on only when the customer confirms it.
        quotedWith = shippingMethodId;
        next = quote.nextAction;
        break;
      }
      case "submit_return": {
        if (!quotedWith) return WEB;
        const sent = await returns.submit(id, {
          revision,
          shippingMethodId: quotedWith,
          quoteFingerprint: next.quoteFingerprint,
          // Show the delivery address first when the action lists it in `confirmations`.
          confirmAddress: next.confirmations?.includes("exchange_address") ?? false,
        });
        current = sent.return;
        const { submission } = sent;
        if (unsupportedInputs(submission, COLLECTS).length) return WEB;
        // A changed price or a missing detail: the customer has to see it before anything is sent again.
        if (submission.status !== "submitted" && submission.status !== "already_submitted") {
          return `Not submitted: ${submission.status}`;
        }
        next = submission.nextAction;
        break;
      }
      case "open_checkout": {
        const handoff =
          next.mode === "instant_only"
            ? { mode: next.mode }
            : { mode: next.mode, quoteFingerprint: next.quoteFingerprint };
        const { checkout } = await returns.openCheckout(id, { revision, ...handoff });
        if (unsupportedInputs(checkout, []).length) return WEB;
        if (checkout.status !== "ready") return `Checkout: ${checkout.status}`;
        return `Card needed: have the browser POST a form field named ticket to ${checkout.destination}`;
      }
      case "reload_return": {
        current = (await returns.getReturn(id)).return;
        next = current.nextAction;
        break;
      }
      case "view_status":
      case "unknown":
        return `The return is ${current.state}`; // pending_review: nothing has moved yet
      default: {
        const sent = current.state === "draft" ? "" : `The return is already submitted (${current.state}). `;
        return `${sent}This example does not do ${next.kind}. ${WEB}`;
      }
    }
  }
  return "Stopped after fifteen steps";
}

console.log(await refund());
