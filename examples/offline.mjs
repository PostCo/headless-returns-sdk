// A refund from lookup to submit, with no network: `fetch` below answers every call with made-up data.
import assert from "node:assert/strict";
import { createReturnsClient } from "@postco/headless-returns";

const money = { cents: 2500, currency: "USD" };
const fingerprint = "0".repeat(32);
const session = (token) => ({ token, expires_at: "2099-01-01T00:00:00Z" });

function snapshot(revision, next_action, state = "draft") {
  return {
    id: "demo-return",
    revision,
    state,
    native: true,
    awaiting_payment: false,
    order_name: "#DEMO",
    counts: { items: 0, refunds: 0, exchanges: 0 },
    actions: [],
    next_action,
  };
}

const item = (next_action) => ({
  id: "demo-item",
  line_item_id: "demo-line",
  requirements: {
    status: "input_required",
    next_action,
    required_inputs: [],
    gaps: [],
    reasons: [{ id: "1", name: "Changed my mind", selected: false, images: "none", has_images: false, image_count: 0, note: "none" }],
    optional_inputs: [],
  },
});

const line = {
  id: "demo-line",
  eligible: true,
  name: "Demo tee - M",
  product_title: "Demo tee",
  variant_title: "M",
  sku: null,
  image_url: null,
  quantity: { available: 1, selected: 0 },
  money: { unit_price: money, tax: { cents: 0, currency: "USD" }, discount: { cents: 0, currency: "USD" }, total: money, label: "USD 25.00" },
  returnable_until: null,
  units: [{ position: 1, ref: "demo-unit" }],
  restriction: null,
};

const chooseItems = { kind: "choose_items" };
const chooseReason = { kind: "choose_reason" };
const chooseMethod = { kind: "choose_method" };
const chooseShipping = { kind: "choose_shipping_method" };
const submitReturn = { kind: "submit_return", quote_fingerprint: fingerprint };

const answers = {
  "POST /sessions": [201, { session: session("demo-session-1"), order: { name: "#DEMO" }, conflict: null, return: null }],
  "POST /returns": [201, { session: session("demo-session-2"), return: snapshot("r1", chooseItems) }],
  "GET /returns/demo-return/items": [200, {
    return: snapshot("r1", chooseItems),
    items: { currency: "USD", lines: [line], page: 1, per_page: 5, total: 1, next_page: null },
    selected: [],
    saved: [],
  }],
  "POST /returns/demo-return/items": [201, { return: snapshot("r2", chooseReason), item: item(chooseReason) }],
  "POST /returns/demo-return/items/demo-item/reason": [200, { return: snapshot("r3", chooseMethod), item: item(chooseMethod) }],
  "POST /returns/demo-return/items/demo-item/selection": [201, {
    return: snapshot("r4", chooseShipping),
    selection: {
      status: "saved",
      method: "original_payment_method",
      kind: "refund",
      type: "refund",
      reference: "demo-choice",
      revision: "r4",
      next_action: { kind: "reload_return" },
    },
  }],
  "POST /returns/demo-return/shipping": [200, {
    return: snapshot("r5", chooseShipping),
    shipping: {
      status: "ready",
      from_address: {
        address1: "1 Example Street",
        address2: null,
        city: "Austin",
        province: "Texas",
        zip: "78701",
        country: "United States",
        first_name: "Demo",
        last_name: "Customer",
        phone: null,
        email: "customer@example.com",
        country_code: "US",
      },
      address_fingerprint: fingerprint,
      contact_errors: [],
      methods: [{
        id: "1",
        kind: "mail",
        title: "Mail",
        description: null,
        badge: null,
        courier_name: null,
        service_type: null,
        fee: null,
        fee_label: null,
        selected: false,
        required_contact_fields: [],
        supports_replacement_address: false,
      }],
      unavailable: [],
      next_action: chooseShipping,
    },
  }],
  "POST /returns/demo-return/quote": [200, {
    return: snapshot("r6", { kind: "review_quote", shipping_method_id: "1" }),
    quote: {
      status: "ready",
      quote: {
        currency: "USD",
        items: [{ name: "Demo tee - M", method: { kind: "refund", name: "original_payment_method" }, credit: money, replacements: [] }],
        adjustments: [],
        fees: [],
        refunds: [{ destination: "original_payment_method", title: "Refund to original payment method", amount: money }],
        balance: { direction: "refund", amount: money },
        payment: { needed_now: false, timing: "none" },
        fingerprint,
        shipping: { method: { id: "1", kind: "mail", title: "Mail" }, customer_borne: false },
        replacement_shipping: null,
      },
      payment_needed: false,
      next_action: submitReturn,
    },
  }],
  "POST /returns/demo-return/submit": [200, {
    return: snapshot("r7", { kind: "view_status" }, "pending_review"),
    submission: { status: "submitted", next_action: { kind: "view_status" } },
  }],
};

async function offlineFetch(url, { method, headers }) {
  assert.equal(new Headers(headers).get("X-Headless-Buyer-IP"), "8.8.8.8");
  const route = `${method} ${new URL(url).pathname.replace("/headless/v1", "")}`;
  const answer = answers[route];
  if (!answer) throw new Error(`The offline example has no answer for ${route}`);
  console.log(`  ${route}`);
  return new Response(JSON.stringify(answer[1]), { status: answer[0] });
}

const client = createReturnsClient({
  secretKey: "offline-example-not-a-real-key",
  baseUrl: "https://returns.example.invalid",
  fetch: offlineFetch,
});
const customer = client.forCustomer({ ip: "8.8.8.8" });

const found = await customer.lookup({ order: "DEMO", emailOrPhone: "customer@example.com" });
const started = await customer.withSession(found.session.token).startReturn();
const returns = customer.withSession(started.replacementSessionToken);
const { id } = started.return;

const { items } = await returns.listItems(id);
const picked = await returns.selectItem(id, { revision: started.return.revision, unitRef: items.lines[0].units[0].ref });
const reasoned = await returns.chooseReason(id, picked.item.id, {
  revision: picked.return.revision,
  reasonId: picked.item.requirements.reasons[0].id,
});
const chosen = await returns.chooseResolution(id, picked.item.id, {
  revision: reasoned.return.revision,
  method: "original_payment_method",
});
const listed = await returns.prepareShipping(id, { revision: chosen.return.revision });
assert.equal(listed.shipping.status, "ready");
const shippingMethodId = listed.shipping.methods[0].id;
const priced = await returns.priceReturn(id, { revision: listed.return.revision, shippingMethodId });
assert.equal(priced.quote.status, "ready");
const sent = await returns.submit(id, {
  revision: priced.return.revision,
  shippingMethodId,
  quoteFingerprint: priced.quote.quote.fingerprint,
});
assert.equal(sent.submission.status, "submitted");
assert.equal(sent.return.state, "pending_review");

console.log(`Offline example finished: the made-up return is ${sent.return.state}.`);
