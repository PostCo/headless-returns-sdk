// src/buyer-ip.ts
var IPV4_MAPPED = 0xffff00000000n;
var NOT_PUBLIC_V4 = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.31.196.0", 24],
  ["192.52.193.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["192.175.48.0", 24],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4]
];
var NOT_PUBLIC_V6 = [
  ["::", 128],
  ["::1", 128],
  ["64:ff9b::", 96],
  ["64:ff9b:1::", 48],
  ["100::", 64],
  ["100:0:0:1::", 64],
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["2620:4f:8000::", 48],
  ["3fff::", 20],
  ["5f00::", 16],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8]
];
var OCTET = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
var GROUP = /^[0-9a-f]{1,4}$/i;
function parseV4(text) {
  const octets = text.split(".");
  if (octets.length !== 4 || !octets.every((octet) => OCTET.test(octet))) return null;
  return octets.reduce((value, octet) => value << 8n | BigInt(octet), 0n);
}
function groupsOf(text, mayEndInV4) {
  if (text === "") return [];
  const parts = text.split(":");
  const groups = [];
  for (const [index, part] of parts.entries()) {
    if (GROUP.test(part)) {
      groups.push(BigInt(`0x${part}`));
      continue;
    }
    const v4 = mayEndInV4 && index === parts.length - 1 ? parseV4(part) : null;
    if (v4 === null) return null;
    groups.push(v4 >> 16n, v4 & 0xffffn);
  }
  return groups;
}
function parseV6(text) {
  const sides = text.split("::");
  if (sides.length > 2) return null;
  const compressed = sides.length === 2;
  const head = groupsOf(sides[0] ?? "", !compressed);
  const tail = compressed ? groupsOf(sides[1] ?? "", true) : [];
  if (!head || !tail) return null;
  const missing = 8 - head.length - tail.length;
  if (compressed ? missing < 1 : missing !== 0) return null;
  const groups = [...head, ...Array(missing).fill(0n), ...tail];
  return groups.reduce((value, group) => value << 16n | group, 0n);
}
var within = (address, base, prefix) => address >> BigInt(128 - prefix) === base >> BigInt(128 - prefix);
function isPublicAddress(value) {
  if (typeof value !== "string" || value.length > 45) return false;
  const v4 = parseV4(value);
  const address = v4 === null ? parseV6(value) : IPV4_MAPPED | v4;
  if (address === null) return false;
  const blockedV4 = NOT_PUBLIC_V4.some(([base, prefix]) => within(address, IPV4_MAPPED | parseV4(base), prefix + 96));
  return !blockedV4 && !NOT_PUBLIC_V6.some(([base, prefix]) => within(address, parseV6(base), prefix));
}

// src/generated/runtime.ts
var NEXT_ACTION_KINDS = ["continue_in_hosted_portal", "continue_in_withdrawal_portal", "view_status", "reload_return", "reload_item", "reload_items", "choose_items", "finish_item", "choose_reason", "answer_questions", "provide_images", "provide_note", "choose_method", "choose_replacement", "save_selection", "choose_shipping_method", "edit_from_address", "choose_exchange_shipping", "review_items", "review_quote", "submit_return", "open_store", "validate_cart", "quote_exchange", "save_exchange", "edit_cart", "unavailable", "setup_card", "finish_payment", "pay_balance", "open_checkout"];
var NEXT_ACTION_FIELDS = { "continue_in_hosted_portal": { "required": [], "optional": ["step", "code"] }, "view_status": { "required": [], "optional": ["code"] }, "choose_items": { "required": [], "optional": ["step"] }, "finish_item": { "required": ["item_id"], "optional": ["step"] }, "choose_reason": { "required": [], "optional": ["step", "stage", "code"] }, "answer_questions": { "required": ["stage"], "optional": ["step", "code", "method"] }, "provide_images": { "required": ["step"], "optional": ["code"] }, "provide_note": { "required": ["step"], "optional": ["code"] }, "choose_method": { "required": [], "optional": ["step", "code", "item_id"] }, "choose_replacement": { "required": [], "optional": ["step", "item_id"] }, "save_selection": { "required": ["method"], "optional": [] }, "choose_shipping_method": { "required": [], "optional": ["step"] }, "edit_from_address": { "required": [], "optional": ["step"] }, "choose_exchange_shipping": { "required": [], "optional": ["quote_fingerprint", "confirmations"] }, "review_quote": { "required": [], "optional": ["shipping_method_id", "step"] }, "submit_return": { "required": ["quote_fingerprint"], "optional": ["confirmations"] }, "save_exchange": { "required": ["quote_fingerprint"], "optional": [] }, "unavailable": { "required": [], "optional": ["step", "code", "message"] }, "setup_card": { "required": ["quote_fingerprint"], "optional": ["confirmations"] }, "finish_payment": { "required": ["mode"], "optional": ["step"] }, "pay_balance": { "required": ["mode"], "optional": ["step"] }, "open_checkout": { "required": ["mode"], "optional": ["step", "quote_fingerprint", "confirmations"] }, "review_items": { "required": [], "optional": ["step"] } };
var ERROR_TYPES = ["authentication_error", "permission_error", "validation_error", "resource_error", "state_error", "rate_limit_error", "api_error"];
var ERROR_CODES = ["address_rejected", "answer_required", "answer_step_not_current", "answers_locked", "answers_rejected", "assistance_required", "buyer_ip_required", "choice_not_reopenable", "claim_create_failed", "claim_empty", "claim_limit_reached", "claim_not_draft", "claim_not_found", "claim_not_pending", "confirmation_required", "connection_not_verified", "contact_required", "declaration_required", "details_rejected", "draft_not_created", "duplicate_answer", "duplicate_photo_ref", "edit_failed", "eu_withdrawal_exists", "evidence_invalid", "evidence_limit", "evidence_required", "fit_step_not_reached", "fit_step_rejected", "gift_return_not_created", "gift_return_not_updated", "gift_returns_support_unavailable", "gift_returns_unavailable", "internal_server_error", "invalid_additional_info", "invalid_address", "invalid_address1", "invalid_address2", "invalid_address_fingerprint", "invalid_answer", "invalid_answers", "invalid_body", "invalid_buyer_info", "invalid_buyer_ip", "invalid_cart_id", "invalid_city", "invalid_claim_reason_id", "invalid_collection_id", "invalid_confirm_address", "invalid_contact", "invalid_content_type", "invalid_country_code", "invalid_credential", "invalid_cursor", "invalid_custom_courier_name", "invalid_customer_email", "invalid_declaration_accepted", "invalid_email", "invalid_exchange_shipping", "invalid_fallback_country_code", "invalid_filters", "invalid_fingerprint", "invalid_first_name", "invalid_from_address", "invalid_in_store_location_id", "invalid_last_name", "invalid_line_item_id", "invalid_line_item_ref", "invalid_line_items", "invalid_locale_code", "invalid_lookup", "invalid_max_price_cents", "invalid_method", "invalid_mode", "invalid_note", "invalid_page", "invalid_phone", "invalid_photo", "invalid_photo_base64", "invalid_photo_ref", "invalid_photo_refs", "invalid_product_id", "invalid_product_info", "invalid_province", "invalid_quote_fingerprint", "invalid_reason_id", "invalid_reason_ref", "invalid_recommendations", "invalid_reference", "invalid_replacement_address", "invalid_resolution_ref", "invalid_revision", "invalid_search", "invalid_selection", "invalid_session", "invalid_shipping_method_id", "invalid_stage", "invalid_state", "invalid_tracking", "invalid_tracking_number", "invalid_unit_ref", "invalid_use_return_address", "invalid_variant_id", "invalid_zip", "item_not_claimable", "item_not_deleted", "item_not_found", "item_not_returnable", "item_not_supported", "item_rejected", "items_not_returnable", "items_rejected", "method_not_accepted", "method_unavailable", "native_returns_unavailable", "no_claimable_items", "no_items_selected", "note_not_accepted", "note_required", "operation_not_allowed", "option_unavailable", "order_not_eligible", "order_not_found", "order_not_verified", "order_unavailable", "photo_not_accepted", "photo_too_large", "photo_unavailable", "photos_not_clearable", "portal_unavailable", "protection_unavailable", "question_unavailable", "quote_changed", "rate_limit_exceeded", "reason_rejected", "reason_required", "reason_step_not_reached", "reason_unavailable", "removal_not_supported", "removal_rejected", "replacement_required", "request_too_large", "resolution_unavailable", "return_already_submitted", "return_not_compatible", "return_not_editable", "return_not_found", "return_not_supported", "shipping_fee_outdated", "shipping_rejected", "shipping_required", "stale_address", "stale_revision", "stale_tracking", "store_exchange_not_supported", "submission_rejected", "submit_failed", "temporarily_unavailable", "tracking_unavailable", "unexpected_field", "unit_unavailable", "unsupported_field", "unsupported_media_type", "upstream_unavailable", "variant_id_not_accepted", "verification_required", "version_not_supported", "version_required", "warranty_claim_not_editable", "warranty_claim_not_found", "warranty_unavailable"];
var SHAPES = { "Configuration": { "type": ["object"], "required": ["available", "default_locale", "supported_locales", "operations", "return_policy_link", "landing_page_disclaimer"], "props": { "available": { "type": ["boolean"] }, "default_locale": { "type": ["string"] }, "supported_locales": { "type": ["array"], "items": { "type": ["string"] } }, "operations": { "type": ["array"], "items": { "type": ["string"] } }, "return_policy_link": { "type": ["string", "null"] }, "landing_page_disclaimer": { "type": ["string", "null"] }, "gift_returns_enabled": { "type": ["boolean"] }, "gift_returns_support_enabled": { "type": ["boolean"] } } }, "SessionToken": { "type": ["object"], "required": ["token", "expires_at"], "props": { "token": { "type": ["string"] }, "expires_at": { "type": ["string"] } } }, "Return": { "type": ["object"], "required": ["id", "revision", "state", "native", "awaiting_payment", "order_name", "counts", "actions", "next_action"], "props": { "id": { "type": ["string"] }, "revision": { "type": ["string"] }, "state": { "type": ["string"] }, "native": { "type": ["boolean"] }, "awaiting_payment": { "type": ["boolean"] }, "order_name": { "type": ["string"] }, "counts": { "type": ["object"], "required": ["items", "refunds", "exchanges"], "props": { "items": { "type": ["number"] }, "refunds": { "type": ["number"] }, "exchanges": { "type": ["number"] } } }, "actions": { "type": ["array"], "items": "NextAction" }, "next_action": "NextAction", "can_cancel": { "type": ["boolean"] }, "can_edit": { "type": ["boolean"] }, "editing": { "type": ["boolean"] } } }, "NextAction": { "type": ["object"], "required": ["kind"], "props": { "kind": { "type": ["string"] } }, "by": "kind", "cases": { "continue_in_hosted_portal": { "required": [], "props": { "step": { "type": ["string"] }, "code": { "type": ["string"] } } }, "view_status": { "required": [], "props": { "code": { "type": ["string"] } } }, "choose_items": { "required": [], "props": { "step": { "type": ["string"] } } }, "finish_item": { "required": ["item_id"], "props": { "item_id": { "type": ["string"] }, "step": { "type": ["string"] } } }, "choose_reason": { "required": [], "props": { "step": { "type": ["string"] }, "stage": { "type": ["number"] }, "code": { "type": ["string"] } } }, "answer_questions": { "required": ["stage"], "props": { "stage": { "type": ["number"] }, "step": { "type": ["string"] }, "code": { "type": ["string"] }, "method": { "type": ["string"] } } }, "provide_images": { "required": ["step"], "props": { "step": { "type": ["string"] }, "code": { "type": ["string"] } } }, "provide_note": { "required": ["step"], "props": { "step": { "type": ["string"] }, "code": { "type": ["string"] } } }, "choose_method": { "required": [], "props": { "step": { "type": ["string"] }, "code": { "type": ["string"] }, "item_id": { "type": ["string"] } } }, "choose_replacement": { "required": [], "props": { "step": { "type": ["string"] }, "item_id": { "type": ["string"] } } }, "save_selection": { "required": ["method"], "props": { "method": { "type": ["string"] } } }, "choose_shipping_method": { "required": [], "props": { "step": { "type": ["string"] } } }, "edit_from_address": { "required": [], "props": { "step": { "type": ["string"] } } }, "choose_exchange_shipping": { "required": [], "props": { "quote_fingerprint": "Fingerprint", "confirmations": { "type": ["array"], "items": { "type": ["string"] } } } }, "review_quote": { "required": [], "props": { "shipping_method_id": { "type": ["string"] }, "step": { "type": ["string"] } } }, "submit_return": { "required": ["quote_fingerprint"], "props": { "quote_fingerprint": "Fingerprint", "confirmations": { "type": ["array"], "items": { "type": ["string"] } } } }, "save_exchange": { "required": ["quote_fingerprint"], "props": { "quote_fingerprint": "Fingerprint" } }, "unavailable": { "required": [], "props": { "step": { "type": ["string"] }, "code": { "type": ["string"] }, "message": { "type": ["string"] } } }, "setup_card": { "required": ["quote_fingerprint"], "props": { "quote_fingerprint": "Fingerprint", "confirmations": { "type": ["array"], "items": { "type": ["string"] } } } }, "finish_payment": { "required": ["mode"], "props": { "mode": { "type": ["string"] }, "step": { "type": ["string"] } } }, "pay_balance": { "required": ["mode"], "props": { "mode": { "type": ["string"] }, "step": { "type": ["string"] } } }, "open_checkout": "OpenCheckoutAction", "review_items": { "required": [], "props": { "step": { "type": ["string"] } } } } }, "Fingerprint": { "type": ["string"] }, "OpenCheckoutAction": { "type": ["object"], "required": ["mode"], "by": "mode", "cases": { "payment": "QuotedCheckoutAction", "instant": "QuotedCheckoutAction", "instant_only": "InstantOnlyCheckoutAction" } }, "QuotedCheckoutAction": { "type": ["object"], "required": ["kind", "mode", "quote_fingerprint"], "props": { "kind": { "type": ["string"] }, "mode": { "type": ["string"] }, "quote_fingerprint": "Fingerprint", "step": { "type": ["string"] }, "confirmations": { "type": ["array"], "items": { "type": ["string"] } } } }, "InstantOnlyCheckoutAction": { "type": ["object"], "required": ["kind", "mode"], "props": { "kind": { "type": ["string"] }, "mode": { "type": ["string"] }, "step": { "type": ["string"] } } }, "ReturnProgress": { "type": ["object"], "required": ["timestamps", "pieces"], "props": { "timestamps": { "type": ["object"], "props": { "submitted": { "type": ["string"] }, "reviewed": { "type": ["string"] }, "received": { "type": ["string"] }, "completed": { "type": ["string"] }, "rejected": { "type": ["string"] }, "archived": { "type": ["string"] } } }, "shipment": { "type": ["object"], "required": ["kind", "status"], "props": { "kind": { "type": ["string"] }, "status": { "type": ["string"] }, "timestamps": { "type": ["object"], "props": { "label_created": { "type": ["string"] }, "dropped_off": { "type": ["string"] }, "picked_up": { "type": ["string"] }, "delivered": { "type": ["string"] } } }, "label_and_packing_slip": { "type": ["boolean"] }, "qr_code_and_packing_slip": { "type": ["boolean"] }, "qr_code": { "type": ["boolean"] }, "printable_label": { "type": ["boolean"] }, "packing_slip": { "type": ["boolean"] }, "customer_note": { "type": ["string"] }, "carrier_tracking": { "type": ["boolean"] }, "hosted_label": { "type": ["boolean"] }, "label_pending": { "type": ["boolean"] }, "drop_off_locations": { "type": ["boolean"] } } }, "pieces": { "type": ["array"], "items": { "type": ["object"], "required": ["reference", "line_item_id", "type", "method", "status"], "props": { "reference": { "type": ["string"] }, "line_item_id": { "type": ["string"] }, "title": { "type": ["string"] }, "type": { "type": ["string"] }, "method": { "type": ["string"] }, "status": { "type": ["string"] }, "reject_reason": { "type": ["string"] }, "keep_item": { "type": ["boolean"] } } } } } }, "ReturnPayment": { "type": ["object"], "required": ["status", "kind"], "props": { "status": { "type": ["string"] }, "kind": { "type": ["string"] }, "amount": { "all": ["Money"] }, "fingerprint": { "type": ["string"] }, "email_sent": { "type": ["boolean"] }, "last4": { "type": ["string"] }, "breakdown": { "type": ["array"], "items": "NamedAmount" }, "items": { "type": ["array"], "items": { "type": ["object"], "required": ["line_item_id", "title"], "props": { "line_item_id": { "type": ["string"] }, "title": { "type": ["string"] }, "replacement": { "type": ["string"] }, "image_url": { "type": ["string"] } } } } } }, "Money": { "type": ["object"], "required": ["cents", "currency"], "props": { "cents": { "type": ["number"] }, "currency": { "type": ["string"] } } }, "NamedAmount": { "type": ["object"], "required": ["name", "amount"], "props": { "name": { "type": ["string"] }, "amount": "Money" } }, "QuestionsResult": { "type": ["object"], "required": ["return", "questions"], "props": { "return": "Return", "questions": { "all": [{}, {}, {}] } } }, "ReturnableLine": { "type": ["object"], "required": ["id", "eligible", "name", "product_title", "variant_title", "sku", "image_url", "quantity", "money", "returnable_until", "units", "restriction"], "props": { "id": { "type": ["string"] }, "eligible": { "type": ["boolean"] }, "name": { "type": ["string"] }, "product_title": { "type": ["string"] }, "variant_title": { "type": ["string", "null"] }, "sku": { "type": ["string", "null"] }, "image_url": { "type": ["string", "null"] }, "quantity": { "type": ["object"], "props": { "available": { "type": ["number"] }, "selected": { "type": ["number"] } } }, "money": { "type": ["object"], "props": { "unit_price": "Money", "tax": "Money", "discount": "Money", "total": "Money", "label": { "type": ["string"] } } }, "returnable_until": { "type": ["string", "null"] }, "units": { "type": ["array"], "items": { "type": ["object"], "required": ["position", "ref"], "props": { "position": { "type": ["number"] }, "ref": { "type": ["string"] } } } }, "restriction": { "type": ["object", "null"], "props": { "code": { "type": ["string"] }, "message": { "type": ["string", "null"] }, "continuation": { "type": ["object", "null"], "props": { "action": { "type": ["string"] } } } } }, "bundle": { "type": ["object"], "required": ["components", "position", "total"], "props": { "components": { "type": ["array"], "items": { "type": ["object"], "required": ["title", "quantity"], "props": { "title": { "type": ["string"] }, "quantity": { "type": ["number"] } } } }, "position": { "type": ["number"] }, "total": { "type": ["number"] }, "in_return": { "type": ["number"] } } } } }, "Item": { "type": ["object"], "required": ["id", "line_item_id", "requirements"], "props": { "id": { "type": ["string"] }, "line_item_id": { "type": ["string"] }, "requirements": "Requirements", "offers": { "type": ["array"], "items": "Offer" } } }, "Requirements": { "type": ["object"], "required": ["status", "next_action", "required_inputs", "gaps", "reasons", "optional_inputs"], "props": { "status": { "type": ["string"] }, "next_action": "NextAction", "required_inputs": { "type": ["array"], "items": "RequiredInput" }, "gaps": { "type": ["array"], "items": "Gap" }, "reasons": { "type": ["array"], "items": { "type": ["object"], "required": ["id", "name", "selected", "images", "has_images", "image_count", "note"], "props": { "id": { "type": ["string"] }, "name": { "type": ["string"] }, "selected": { "type": ["boolean"] }, "images": { "type": ["string"] }, "has_images": { "type": ["boolean"] }, "image_count": { "type": ["number"] }, "image_instruction": { "type": ["string"] }, "note": { "type": ["string"] } } } }, "optional_inputs": { "type": ["array"], "items": "RequiredInput" } } }, "RequiredInput": { "type": ["object"], "required": ["field"], "props": { "field": { "type": ["string"] }, "required": { "type": ["boolean"] }, "choices": { "type": ["array"], "items": { "type": ["string"] } }, "min": { "type": ["number"] }, "question": { "type": ["string"] }, "title": { "type": ["string"] }, "type": { "type": ["string"] }, "options": { "type": ["array"], "items": { "type": ["object"], "required": ["id", "name"], "props": { "id": { "type": ["string"] }, "name": { "type": ["string"] } } } }, "columns": { "type": ["array"], "items": "FitColumn" } } }, "FitColumn": { "type": ["object"], "required": ["key", "label", "areas", "asks_value", "units"], "props": { "key": { "type": ["string"] }, "label": { "type": ["string"] }, "areas": { "type": ["array"], "items": { "type": ["string"] } }, "asks_value": { "type": ["boolean"] }, "units": { "any": [{ "type": ["array"], "items": { "type": ["string"] } }, { "type": ["null"] }] }, "measured_on": { "type": ["string", "null"] }, "guide": { "any": ["FitGuide", { "type": ["null"] }] } } }, "FitGuide": { "type": ["object"], "required": ["name", "words", "picture_url"], "props": { "name": { "type": ["string"] }, "words": { "type": ["string"] }, "picture_url": { "any": [{ "type": ["string"] }, { "type": ["null"] }] } } }, "Gap": { "type": ["object"], "required": ["step", "code"], "props": { "step": { "type": ["string"] }, "code": { "type": ["string"] } } }, "Offer": { "type": ["object"], "required": ["method", "kind", "name", "value", "bonus", "bonus_status", "total"], "props": { "method": { "type": ["string"] }, "kind": { "type": ["string"] }, "return_method_id": { "type": ["number"] }, "name": { "type": ["string"] }, "description": { "type": ["string", "null"] }, "value": "Money", "bonus": "Money", "bonus_status": { "type": ["string"] }, "total": "Money", "loyalty_points": { "type": ["number"] } } }, "SavedChoice": { "type": ["object"], "required": ["reference", "type", "method", "line_item_id", "title"], "props": { "reference": { "type": ["string"] }, "type": { "type": ["string"] }, "method": { "type": ["string"] }, "line_item_id": { "type": ["string"] }, "title": { "type": ["string"] }, "replacement_title": { "type": ["string"] } } }, "ReplacementsResult": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "ready": "ReplacementsReady", "input_required": "CatalogOrReplacementsRefused", "hosted_continuation": "CatalogOrReplacementsRefused", "blocked": "CatalogOrReplacementsRefused", "unavailable": "CatalogOrReplacementsRefused", "not_offered": "CatalogOrReplacementsRefused" } }, "ReplacementsReady": { "type": ["object"], "required": ["status", "currency", "method", "returning_value", "product", "variants"], "props": { "status": { "type": ["string"] }, "currency": { "type": ["string"] }, "method": { "type": ["string"] }, "returning_value": "Money", "product": { "type": ["object"], "props": { "id": { "type": ["string"] }, "title": { "type": ["string"] } } }, "option_groups": { "type": ["array"], "items": { "type": ["object"], "required": ["name", "values"], "props": { "name": { "type": ["string"] }, "values": { "type": ["array"], "items": { "type": ["string"] } } } } }, "current_options": { "type": ["array"], "items": { "type": ["string"] } }, "variants": { "type": ["array"], "items": { "type": ["object"], "required": ["id", "price", "bonus", "balance"], "props": { "id": { "type": ["string"] }, "product_id": { "type": ["string"] }, "title": { "type": ["string"] }, "product_title": { "type": ["string"] }, "options": { "type": ["array"], "items": { "type": ["string"] } }, "image_url": { "type": ["string", "null"] }, "price": "Money", "bonus": "Money", "balance": "Money" } } } } }, "CatalogOrReplacementsRefused": { "type": ["object"], "required": ["status", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction", "required_inputs": { "type": ["array"], "items": "RequiredInput" }, "gaps": { "type": ["array"], "items": "Gap" } } }, "selectionResult": { "type": ["object"], "required": ["return", "selection"], "props": { "return": "Return", "selection": "Selection" } }, "Selection": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "saved": "SelectionSaved", "input_required": "SelectionInputRequired", "hosted_continuation": "SelectionHosted", "unavailable": "SelectionUnavailable" } }, "SelectionSaved": { "type": ["object"], "required": ["status", "method", "kind", "type", "reference", "revision", "next_action"], "props": { "status": { "type": ["string"] }, "method": { "type": ["string"] }, "kind": { "type": ["string"] }, "type": { "type": ["string"] }, "reference": { "type": ["string"] }, "revision": { "type": ["string"] }, "next_action": "NextAction" } }, "SelectionInputRequired": { "type": ["object"], "required": ["status", "next_action", "required_inputs", "gaps"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction", "required_inputs": "RequiredInputs", "gaps": "Gaps" } }, "RequiredInputs": { "type": ["array"], "items": "RequiredInput" }, "Gaps": { "type": ["array"], "items": "Gap" }, "SelectionHosted": { "type": ["object"], "required": ["status", "next_action", "required_inputs", "gaps"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction", "required_inputs": "RequiredInputs", "gaps": "Gaps" } }, "SelectionUnavailable": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction", "required_inputs": "RequiredInputs", "gaps": "Gaps" } }, "Removed": { "type": ["object"], "required": ["type", "line_item_id"], "props": { "type": { "type": ["string"] }, "line_item_id": { "type": ["string"] } } }, "ShippingOutcome": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "ready": "ShippingReady", "blocked": "ShippingBlocked", "hosted_continuation": "ShippingHosted" } }, "ShippingReady": { "type": ["object"], "required": ["status", "from_address", "contact_errors", "methods", "unavailable", "next_action"], "props": { "status": { "type": ["string"] }, "selected_shipping_method_id": "SelectedShippingMethodId", "address_fingerprint": "AddressFingerprint", "from_address": "FromAddress", "replacement_address": "ReplacementDestination", "can_edit_replacement_address": "CanEditReplacementAddress", "contact_errors": "ContactErrors", "methods": "ShippingMethods", "unavailable": "UnavailableMethods", "next_action": "NextAction" } }, "SelectedShippingMethodId": { "type": ["string"] }, "AddressFingerprint": { "type": ["string"] }, "FromAddress": { "type": ["object"] }, "ReplacementDestination": { "type": ["object"] }, "CanEditReplacementAddress": { "type": ["boolean"] }, "ContactErrors": { "type": ["array"], "items": { "type": ["object"] } }, "ShippingMethods": { "type": ["array"], "items": "ShippingMethod" }, "ShippingMethod": { "type": ["object"], "required": ["id", "kind", "title", "description", "badge", "courier_name", "service_type", "fee", "fee_label", "selected", "required_contact_fields", "supports_replacement_address"], "props": { "id": { "type": ["string"] }, "kind": { "type": ["string"] }, "title": { "type": ["string"] }, "description": { "type": ["string", "null"] }, "badge": { "type": ["string", "null"] }, "courier_name": { "type": ["string", "null"] }, "service_type": { "type": ["string", "null"] }, "fee": { "any": ["Money", { "type": ["null"] }] }, "fee_label": { "type": ["string", "null"] }, "selected": { "type": ["boolean"] }, "store_list_url": { "type": ["string"] }, "supports_replacement_address": { "type": ["boolean"] }, "required_contact_fields": { "type": ["array"], "items": { "type": ["string"] } } } }, "UnavailableMethods": { "type": ["array"], "items": { "type": ["object"], "required": ["id", "title", "problems"], "props": { "id": { "type": ["string"] }, "title": { "type": ["string"] }, "problems": { "type": ["array"], "items": { "type": ["object"] } } } } }, "ShippingBlocked": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "address_fingerprint": "AddressFingerprint", "from_address": "FromAddress", "replacement_address": "ReplacementDestination", "can_edit_replacement_address": "CanEditReplacementAddress", "contact_errors": "ContactErrors", "methods": "ShippingMethods", "unavailable": "UnavailableMethods", "next_action": "NextAction", "messages": "Messages" } }, "Messages": { "type": ["array"], "items": { "type": ["string"] } }, "ShippingHosted": { "type": ["object"], "required": ["status", "code", "hosted_continuation", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "hosted_continuation": "HostedContinuation", "next_action": "NextAction" } }, "HostedContinuation": { "type": ["object"], "required": ["kind", "step"], "props": { "kind": { "type": ["string"] }, "step": { "type": ["string"] }, "code": { "type": ["string"] } } }, "QuoteOutcome": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "ready": "QuoteReady", "payment_required": "QuotePaymentRequired", "hosted_continuation": "QuoteHosted", "input_required": "QuoteInputRequired", "blocked": "QuoteBlocked" } }, "QuoteReady": { "type": ["object"], "required": ["status", "quote", "payment_needed", "next_action"], "props": { "status": { "type": ["string"] }, "quote": "Quote", "payment_needed": { "type": ["boolean"] }, "next_action": "NextAction" } }, "Quote": { "type": ["object"], "required": ["currency", "fingerprint", "items", "adjustments", "fees", "refunds", "balance", "payment", "shipping"], "props": { "currency": { "type": ["string"] }, "fingerprint": { "type": ["string"] }, "instant_exchange": { "type": ["object"], "required": ["kind", "amount"], "props": { "kind": { "type": ["string"] }, "amount": "Money" } }, "items": { "type": ["array"], "items": { "type": ["object"], "required": ["method", "credit", "replacements"], "props": { "name": { "type": ["string"] }, "method": { "type": ["object"], "props": { "kind": { "type": ["string"] }, "name": { "type": ["string"] } } }, "credit": "Money", "replacements": { "type": ["array"], "items": { "type": ["object"], "props": { "name": { "type": ["string"] }, "amount": "Money" } } }, "loyalty_points": { "type": ["number"] } } } }, "adjustments": { "type": ["array"], "items": "NamedAmount" }, "included_tax": { "all": ["Money"] }, "fees": { "type": ["array"], "items": "NamedAmount" }, "refunds": { "type": ["array"], "items": { "type": ["object"], "required": ["destination", "amount"], "props": { "destination": { "type": ["string"] }, "title": { "type": ["string"] }, "amount": "Money" } } }, "balance": { "type": ["object"], "required": ["direction", "amount"], "props": { "direction": { "type": ["string"] }, "amount": "Money" } }, "payment": { "type": ["object"], "required": ["needed_now", "timing"], "props": { "needed_now": { "type": ["boolean"] }, "timing": { "type": ["string"] }, "amount": "Money", "action": { "type": ["string"] } } }, "shipping": { "type": ["object"], "required": ["method", "customer_borne"], "props": { "method": { "type": ["object"], "props": { "id": { "type": ["string"] }, "kind": { "type": ["string"] }, "title": { "type": ["string"] } } }, "customer_borne": { "type": ["boolean"] }, "label_fee": "Money" } }, "replacement_shipping": { "type": ["object", "null"] } } }, "QuotePaymentRequired": { "type": ["object"], "required": ["status", "quote", "payment_needed", "next_action"], "props": { "status": { "type": ["string"] }, "quote": "Quote", "payment_needed": { "type": ["boolean"] }, "next_action": "NextAction", "inputs": "Inputs" } }, "Inputs": { "type": ["array"], "items": "CheckoutInput" }, "CheckoutInput": { "type": ["object"], "required": ["field"], "props": { "field": { "type": ["string"] }, "required": { "type": ["boolean"] } } }, "QuoteHosted": { "type": ["object"], "required": ["status", "code", "hosted_continuation", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "quote": "Quote", "payment_needed": { "type": ["boolean"] }, "hosted_continuation": "HostedContinuation", "next_action": "NextAction" } }, "QuoteInputRequired": { "type": ["object"], "required": ["status", "code", "inputs", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "inputs": "Inputs", "next_action": "NextAction" } }, "QuoteBlocked": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "inputs": "Inputs", "next_action": "NextAction", "messages": "Messages" } }, "SubmissionOutcome": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "submitted": "SubmissionSubmitted", "already_submitted": "SubmissionAlreadySubmitted", "stale": "SubmissionStale", "blocked": "SubmissionBlocked", "input_required": "SubmissionInputRequired", "payment_required": "SubmissionPaymentRequired", "hosted_continuation": "SubmissionHosted" } }, "SubmissionSubmitted": { "type": ["object"], "required": ["status", "next_action"], "props": { "status": { "type": ["string"] }, "next_action": "NextAction" } }, "SubmissionAlreadySubmitted": { "type": ["object"], "required": ["status", "next_action"], "props": { "status": { "type": ["string"] }, "next_action": "NextAction" } }, "SubmissionStale": { "type": ["object"], "required": ["code"], "by": "code", "cases": { "revision_changed": "SubmissionRevisionChanged", "quote_changed": "SubmissionQuoteChanged" } }, "SubmissionRevisionChanged": { "type": ["object"], "required": ["status", "code", "revision", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "revision": { "type": ["string"] }, "next_action": "NextAction" } }, "SubmissionQuoteChanged": { "type": ["object"], "required": ["status", "code", "revision", "quote", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "revision": { "type": ["string"] }, "quote": "Quote", "next_action": "NextAction" } }, "SubmissionBlocked": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "inputs": "Inputs", "next_action": "NextAction", "messages": "Messages" } }, "SubmissionInputRequired": { "type": ["object"], "required": ["status", "code", "inputs", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "inputs": "Inputs", "address": { "type": ["object"] }, "next_action": "NextAction" } }, "SubmissionPaymentRequired": { "type": ["object"], "required": ["status", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "quote": "Quote", "inputs": "Inputs", "next_action": "NextAction" } }, "SubmissionHosted": { "type": ["object"], "required": ["status", "code", "hosted_continuation", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "quote": "Quote", "hosted_continuation": "HostedContinuation", "next_action": "NextAction" } }, "HandoffOutcome": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "ready": "HandoffReady", "stale": "HandoffStale", "unavailable": "HandoffUnavailable" } }, "HandoffReady": { "type": ["object"], "required": ["status", "destination", "ticket"], "props": { "status": { "type": ["string"] }, "destination": { "type": ["string"] }, "ticket": { "type": ["string"] } } }, "HandoffStale": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction" } }, "HandoffUnavailable": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "inputs": { "type": ["array"], "items": "CheckoutInput" }, "next_action": "NextAction" } }, "CancellationOutcome": { "type": ["object"], "required": ["status"], "by": "status", "cases": { "cancelled": "Cancelled", "already_cancelled": "AlreadyCancelled", "stale": "CancellationStale", "unavailable": "CancellationUnavailable", "hosted_continuation": "CancellationHosted" } }, "Cancelled": { "type": ["object"], "required": ["status", "next_action"], "props": { "status": { "type": ["string"] }, "next_action": "NextAction" } }, "AlreadyCancelled": { "type": ["object"], "required": ["status", "next_action"], "props": { "status": { "type": ["string"] }, "next_action": "NextAction" } }, "CancellationStale": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction" } }, "CancellationUnavailable": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction" } }, "CancellationHosted": { "type": ["object"], "required": ["status", "code", "next_action"], "props": { "status": { "type": ["string"] }, "code": { "type": ["string"] }, "next_action": "NextAction" } } };
var OPERATIONS = { "getConfiguration": { "method": "GET", "input": [], "answers": { "200": { "type": ["object"], "required": ["configuration"], "props": { "configuration": "Configuration" } } } }, "createSession": { "method": "POST", "input": ["order", "emailOrPhone"], "answers": { "201": { "type": ["object"], "required": ["session", "order", "conflict", "return"], "props": { "session": "SessionToken", "order": { "type": ["object"], "required": ["name"], "props": { "name": { "type": ["string"] } } }, "conflict": { "type": ["string", "null"] }, "return": { "any": ["Return", { "type": ["null"] }] } } } } }, "createReturn": { "method": "POST", "input": [], "answers": { "200": { "type": ["object"], "required": ["session", "return"], "props": { "session": "SessionToken", "return": "Return" } }, "201": { "type": ["object"], "required": ["session", "return"], "props": { "session": "SessionToken", "return": "Return" } } } }, "getReturn": { "method": "GET", "input": [], "answers": { "200": { "type": ["object"], "required": ["return"], "props": { "return": "Return", "progress": "ReturnProgress", "payment": "ReturnPayment" } } } }, "listReturnQuestions": { "method": "GET", "input": [], "answers": { "200": "QuestionsResult" } }, "saveReturnQuestions": { "method": "POST", "input": ["revision", "answers"], "answers": { "200": "QuestionsResult" } }, "listItems": { "method": "GET", "input": [], "answers": { "200": { "type": ["object"], "required": ["return", "items", "selected", "saved"], "props": { "return": "Return", "items": { "type": ["object"], "required": ["currency", "lines", "page", "per_page", "total", "next_page"], "props": { "currency": { "type": ["string"] }, "lines": { "type": ["array"], "items": "ReturnableLine" }, "page": { "type": ["number"] }, "per_page": { "type": ["number"] }, "total": { "type": ["number"] }, "next_page": { "type": ["number", "null"] } } }, "selected": { "type": ["array"], "items": "Item" }, "saved": { "type": ["array"], "items": "SavedChoice" } } } } }, "selectItem": { "method": "POST", "input": ["revision", "unitRef"], "answers": { "201": { "type": ["object"], "required": ["return", "item"], "props": { "return": "Return", "item": "Item" } } } }, "getItem": { "method": "GET", "input": [], "answers": { "200": { "type": ["object"], "required": ["return", "item"], "props": { "return": "Return", "item": "Item" } } } }, "saveReason": { "method": "POST", "input": ["revision", "reasonId"], "answers": { "200": { "type": ["object"], "required": ["return", "item"], "props": { "return": "Return", "item": "Item" } } } }, "saveAnswers": { "method": "POST", "input": ["revision", "stage", "answers"], "answers": { "200": { "type": ["object"], "required": ["return", "item"], "props": { "return": "Return", "item": "Item" } } } }, "listReplacements": { "method": "GET", "input": ["method"], "answers": { "200": { "type": ["object"], "required": ["return", "replacements"], "props": { "return": "Return", "replacements": "ReplacementsResult" } } } }, "saveSelection": { "method": "POST", "input": ["revision", "method"], "answers": { "200": "selectionResult", "201": "selectionResult" } }, "removeChoice": { "method": "POST", "input": ["revision", "reference"], "answers": { "200": { "type": ["object"], "required": ["return", "removed"], "props": { "return": "Return", "removed": "Removed" } } } }, "getShippingMethods": { "method": "POST", "input": ["revision"], "answers": { "200": { "type": ["object"], "required": ["return", "shipping"], "props": { "return": "Return", "shipping": "ShippingOutcome" } } } }, "reviewQuote": { "method": "POST", "input": ["revision", "shippingMethodId"], "answers": { "200": { "type": ["object"], "required": ["return", "quote"], "props": { "return": "Return", "quote": "QuoteOutcome" } } } }, "submitReturn": { "method": "POST", "input": ["revision", "quoteFingerprint", "shippingMethodId"], "answers": { "200": { "type": ["object"], "required": ["return", "submission"], "props": { "return": "Return", "submission": "SubmissionOutcome" } } } }, "startHostedCheckout": { "method": "POST", "input": ["revision", "mode"], "answers": { "200": { "type": ["object"], "required": ["return", "checkout"], "props": { "return": "Return", "checkout": "HandoffOutcome" } } } }, "cancelReturn": { "method": "POST", "input": ["revision"], "answers": { "200": { "type": ["object"], "required": ["return", "cancellation"], "props": { "return": "Return", "cancellation": "CancellationOutcome" } } } } };

// src/errors.ts
var KNOWN_API_CODES = new Set(ERROR_CODES);
function apiCode(word2) {
  return KNOWN_API_CODES.has(word2) ? word2 : "unknown";
}
var PostcoReturnsError = class _PostcoReturnsError extends Error {
  name = "PostcoReturnsError";
  code;
  type;
  /** The API's own word for the error. Read it when `code` is `unknown`. */
  rawCode;
  /** The runtime's word for a network failure, such as `ECONNREFUSED`, where it gives one. */
  systemCode;
  /** HTTP status, absent when no answer arrived. */
  status;
  retryAfterSeconds;
  /** The API's `X-Request-Id`. Quote it when asking PostCo for help. */
  requestId;
  /**
   * True when a write got no clear answer, so it may or may not be saved. Read the return before
   * doing anything else. The SDK never sends a write twice.
   */
  writeMayHaveHappened;
  /** The request field or header the API refused. */
  param;
  /** Why an order cannot be returned, on `order_not_eligible`. */
  reason;
  /** What the API says to do next, on refusals that have a way forward. */
  nextAction;
  constructor(details) {
    super(details.message);
    this.code = details.code;
    this.type = details.type;
    this.rawCode = details.rawCode;
    this.systemCode = details.systemCode;
    this.status = details.status;
    this.retryAfterSeconds = details.retryAfterSeconds;
    this.requestId = details.requestId;
    this.writeMayHaveHappened = details.writeMayHaveHappened ?? false;
    this.param = details.param;
    this.reason = details.reason;
    this.nextAction = details.nextAction;
    Object.defineProperty(this, "currentReturn", { value: details.currentReturn });
  }
  /** @internal */
  static from(details) {
    return new _PostcoReturnsError(details);
  }
};
function isPostcoReturnsError(error) {
  return error instanceof Error && error.name === "PostcoReturnsError";
}
function invalidArgument(message) {
  return PostcoReturnsError.from({ code: "invalid_argument", type: "usage_error", message });
}

// src/caller.ts
var HEADER_SAFE = /^[\x21-\x7e]+$/;
var isHeaderSafe = (value) => typeof value === "string" && HEADER_SAFE.test(value);
function looksLikeBrowser() {
  const scope = globalThis;
  const page = scope.window !== void 0 && scope.document !== void 0;
  return page || typeof scope.importScripts === "function" || scope.navigator?.product === "ReactNative";
}
function secretKeyCaller(secretKey) {
  if (looksLikeBrowser()) {
    throw PostcoReturnsError.from({
      code: "browser_not_allowed",
      type: "usage_error",
      message: "The secret key must stay on your server. This looks like a browser or app, where customers can read it. Call the SDK from your server and send the browser only what it needs to show."
    });
  }
  if (!isHeaderSafe(secretKey)) {
    throw invalidArgument("secretKey must be a non-empty string with no spaces or line breaks.");
  }
  if (secretKey.startsWith("pk_")) {
    throw invalidArgument("secretKey is a public app key (pk_...). createReturnsClient needs the store's secret key.");
  }
  return { authorization: `Bearer ${secretKey}` };
}
function publishableKeyCaller(publishableKey) {
  if (!isHeaderSafe(publishableKey) || !publishableKey.startsWith("pk_") || publishableKey.length === 3) {
    throw invalidArgument("publishableKey must start with pk_ and contain no spaces or line breaks.");
  }
  return { authorization: `Bearer ${publishableKey}` };
}
function withCustomerIp(caller, ip) {
  if (!isPublicAddress(ip)) {
    throw invalidArgument(
      "forCustomer needs the customer's own public IPv4 or IPv6 address, as one value. Take it from your hosting provider, never from anything the browser can set. For local development, pass any public test address."
    );
  }
  return { ...caller, "x-headless-buyer-ip": ip };
}

// src/casing.ts
var ACTION_KEYS = /* @__PURE__ */ new Set(["next_action", "actions"]);
var KNOWN_KINDS = new Set(NEXT_ACTION_KINDS);
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var camel = (key) => key.replace(/_([a-z0-9])/g, (_, letter) => letter.toUpperCase());
var snake = (key) => key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
function fromWire(value, holdsAction = false) {
  if (Array.isArray(value)) return value.map((entry) => fromWire(entry, holdsAction));
  if (!isRecord(value)) return value;
  const result = Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [camel(key), fromWire(entry, ACTION_KEYS.has(key))])
  );
  const { kind } = result;
  if (!holdsAction || typeof kind !== "string" || KNOWN_KINDS.has(kind)) return result;
  return { ...result, kind: "unknown", rawKind: kind };
}
function toWire(value) {
  if (Array.isArray(value)) return value.map(toWire);
  if (!isRecord(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([key, entry]) => [snake(key), toWire(entry)]));
}

// src/body.ts
var MAX_ANSWER_BYTES = 1e6;
var LONE_SURROGATE = /\p{Surrogate}/u;
function encodeBody(body) {
  const strings = [];
  try {
    const text = JSON.stringify(toWire(body), (key, value) => {
      if (typeof value !== "string") return value;
      if (LONE_SURROGATE.test(value)) throw new Error("broken text");
      if (key !== "method" && value.length >= 4) strings.push(value);
      return value;
    });
    return { text, strings };
  } catch {
    throw invalidArgument("The input cannot be sent: it holds a BigInt, a circular reference or broken Unicode.");
  }
}
var isWellFormed = (value) => !LONE_SURROGATE.test(value);
async function readAnswer(response) {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_ANSWER_BYTES) {
      reader.cancel().catch(() => void 0);
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

// src/input.ts
function inputWith(input, fields) {
  if (!isRecord(input)) throw invalidArgument("This call needs an input object.");
  const missing = fields.find((field) => input[field] === void 0 || input[field] === null || input[field] === "");
  if (missing) throw invalidArgument(`This call needs ${missing}.`);
  return input;
}
function pathSegment(value, name) {
  if (typeof value !== "string" || value === "" || value === "." || value === ".." || !isWellFormed(value)) {
    throw invalidArgument(`${name} must be a value a response gave you.`);
  }
  return encodeURIComponent(value);
}
function pageNumber(page) {
  if (!Number.isInteger(page) || page < 1) throw invalidArgument("page must be a whole number from 1.");
  return String(page);
}

// src/return-session.ts
function returnSession(send, token, runtime) {
  let replaced = false;
  async function call(request) {
    if (replaced) {
      throw PostcoReturnsError.from({
        code: "session_replaced",
        type: "usage_error",
        message: "startReturn replaced this session token. Save replacementSessionToken and continue with customer.withSession(replacementSessionToken)."
      });
    }
    return send({ ...request, session: token });
  }
  const data = async (operation, path, input) => (await call({ operation, path, ...input !== void 0 && { input } })).data;
  const given = async (operation, path, input) => data(operation, path, inputWith(input, []));
  const returnPath = (returnId) => `/returns/${pathSegment(returnId, "returnId")}`;
  const itemPath = (returnId, itemId) => `${returnPath(returnId)}/items/${pathSegment(itemId, "itemId")}`;
  const session = {
    async startReturn(input = {}) {
      const { status, data: started } = await call({
        operation: "createReturn",
        path: "/returns",
        input: inputWith(input, []),
        recover: "Call startReturn again on this session: it reopens the draft if one was made."
      });
      replaced = true;
      return {
        replacementSessionToken: started.session.token,
        expiresAt: started.session.expiresAt,
        created: status === 201,
        return: started.return
      };
    },
    getReturn: async (returnId) => data("getReturn", returnPath(returnId)),
    getReturnQuestions: async (returnId) => data("listReturnQuestions", `${returnPath(returnId)}/questions`),
    answerReturnQuestions: async (returnId, input) => given("saveReturnQuestions", `${returnPath(returnId)}/questions`, input),
    listItems: async (returnId, options) => data("listItems", `${returnPath(returnId)}/items`, { page: pageNumber(options?.page ?? 1) }),
    selectItem: async (returnId, input) => given("selectItem", `${returnPath(returnId)}/items`, input),
    getItem: async (returnId, itemId) => data("getItem", itemPath(returnId, itemId)),
    chooseReason: async (returnId, itemId, input) => given("saveReason", `${itemPath(returnId, itemId)}/reason`, input),
    answerQuestions: async (returnId, itemId, input) => given("saveAnswers", `${itemPath(returnId, itemId)}/answers`, input),
    listReplacements: async (returnId, itemId, input) => given("listReplacements", `${itemPath(returnId, itemId)}/replacements`, input),
    chooseResolution: async (returnId, itemId, input) => given("saveSelection", `${itemPath(returnId, itemId)}/selection`, input),
    removeItem: async (returnId, input) => given("removeChoice", `${returnPath(returnId)}/remove`, input),
    prepareShipping: async (returnId, input) => given("getShippingMethods", `${returnPath(returnId)}/shipping`, input),
    priceReturn: async (returnId, input) => given("reviewQuote", `${returnPath(returnId)}/quote`, input),
    submit: async (returnId, input) => given("submitReturn", `${returnPath(returnId)}/submit`, input),
    cancel: async (returnId, input) => given("cancelReturn", `${returnPath(returnId)}/cancel`, input)
  };
  if (runtime === "browser") return session;
  const serverSession = {
    ...session,
    openCheckout: async (returnId, input) => given("startHostedCheckout", `${returnPath(returnId)}/checkout`, input)
  };
  return serverSession;
}

// src/shape.ts
var typeOf = (value) => value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
function fault(value, ref, path = "answer") {
  const shape = typeof ref === "string" ? SHAPES[ref] : ref;
  if (typeof shape === "string") return fault(value, shape, path);
  if (shape.any) {
    const faults = shape.any.map((member) => fault(value, member, path));
    return faults.every(Boolean) ? faults[0] : void 0;
  }
  if (shape.all) return shape.all.map((member) => fault(value, member, path)).find(Boolean);
  if (shape.type && !shape.type.includes(typeOf(value))) return path;
  if (Array.isArray(value)) {
    const { items } = shape;
    return items && value.map((entry) => fault(entry, items, `${path}[]`)).find(Boolean);
  }
  if (!isRecord(value)) return void 0;
  const missing = shape.required?.find((name) => value[name] === void 0);
  if (missing) return `${path}.${missing}`;
  for (const [name, held] of Object.entries(shape.props ?? {})) {
    if (value[name] === void 0 || value[name] === null && !shape.required?.includes(name)) continue;
    const found = fault(value[name], held, `${path}.${name}`);
    if (found) return found;
  }
  const picked = shape.by === void 0 ? void 0 : String(value[shape.by]);
  return picked !== void 0 && Object.hasOwn(shape.cases ?? {}, picked) ? fault(value, shape.cases[picked], path) : void 0;
}

// src/refusal.ts
var API_TYPES = new Set(ERROR_TYPES);
var FROM_A_GATEWAY = {
  429: { code: "rate_limit_exceeded", type: "rate_limit_error" },
  503: { code: "temporarily_unavailable", type: "api_error" }
};
var HTTP_DATE = /^[A-Za-z]{3}, \d{2} [A-Za-z]{3} \d{4} \d{2}:\d{2}:\d{2} GMT$/;
function retryAfterSeconds(value) {
  if (value === null) return void 0;
  if (/^\d{1,6}$/.test(value)) return Number(value);
  if (!HTTP_DATE.test(value)) return void 0;
  const wait = Math.ceil((Date.parse(value) - Date.now()) / 1e3);
  return Number.isNaN(wait) ? void 0 : Math.max(0, wait);
}
var word = (value, safe) => safe.word(value);
var COPY = {
  step: word,
  code: word,
  method: word,
  mode: word,
  stage: (value) => [1, 2, 3, 4].includes(value) ? value : void 0,
  item_id: (value, safe) => safe.reference(value),
  shipping_method_id: (value, safe) => safe.number(value),
  quote_fingerprint: (value, safe) => safe.fingerprint(value),
  confirmations: (value, safe) => Array.isArray(value) ? value.map(safe.word).filter(Boolean) : void 0
};
function nextActionOf(value, safe) {
  if (!isRecord(value)) return void 0;
  const kind = safe.word(value.kind);
  if (!kind) return void 0;
  const known = NEXT_ACTION_KINDS.includes(kind);
  const carried = NEXT_ACTION_FIELDS[kind];
  const names = known ? [...carried?.required ?? [], ...carried?.optional ?? []] : [];
  const kept = { kind };
  for (const name of names) {
    const copied = COPY[name]?.(value[name], safe);
    if (copied !== void 0) kept[name] = copied;
  }
  return fault(kept, "NextAction") ? void 0 : fromWire(kept, true);
}
function currentReturnOf(value) {
  return fault(value, "Return") ? void 0 : fromWire(value);
}
function errorObject(text) {
  try {
    const body = JSON.parse(text ?? "");
    return isRecord(body) && isRecord(body.error) ? body.error : {};
  } catch {
    return {};
  }
}
function refusal(answer, write, safe) {
  const { status } = answer;
  const error = errorObject(answer.text);
  const rawCode = safe.word(error.code);
  const gateway = error.code === void 0 ? FROM_A_GATEWAY[status] : void 0;
  const code = gateway?.code ?? (error.code === void 0 ? "bad_response" : apiCode(rawCode ?? ""));
  const type = typeof error.type === "string" && API_TYPES.has(error.type) ? error.type : gateway?.type;
  const named = rawCode ?? gateway?.code;
  return PostcoReturnsError.from({
    code,
    rawCode,
    type: type ?? (status >= 500 ? "api_error" : "response_error"),
    message: `The API refused the request (HTTP ${status}${named ? `, ${named}` : ""}).`,
    status,
    retryAfterSeconds: retryAfterSeconds(answer.retryAfter),
    requestId: safe.requestId(answer.requestId),
    // 408 and 499 mean the other side gave up waiting, which says nothing about the write.
    writeMayHaveHappened: write && (status >= 500 || status === 408 || status === 499),
    param: safe.word(error.param),
    reason: safe.word(error.reason),
    nextAction: nextActionOf(error.next_action, safe),
    currentReturn: currentReturnOf(error.return)
  });
}

// src/safe.ts
var WORD = /^[A-Za-z][A-Za-z_-]{0,63}$/;
var REFERENCE = /^[A-Za-z0-9_=-]{1,1024}--[0-9a-f]{32,128}$/;
var FINGERPRINT = /^[0-9a-f]{32}$/;
var REQUEST_ID = /^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;
var SYSTEM_CODE = /^[A-Z][A-Z0-9_]{2,63}$/;
var ROW_ID = /^[1-9]\d{0,17}$/;
function safeReader(secrets) {
  const read = (pattern) => (value) => typeof value === "string" && pattern.test(value) && !secrets.some((secret) => value.includes(secret)) ? value : void 0;
  return {
    word: read(WORD),
    reference: read(REFERENCE),
    fingerprint: read(FINGERPRINT),
    number: read(ROW_ID),
    requestId: read(REQUEST_ID),
    systemCode: read(SYSTEM_CODE)
  };
}

// src/version.ts
var API_VERSION = "2027-01-01";

// src/transport.ts
var PREFIX = "/headless/v1";
var LOCAL_HOSTS = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "[::1]"]);
var MAX_TIMEOUT_MS = 2147483647;
var READ_IT_FIRST = "The change may or may not be saved; read the return before anything else.";
function apiRoot(baseUrl) {
  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    throw invalidArgument("baseUrl must be an absolute URL, such as https://returns.example.com");
  }
  const secure = url.protocol === "https:" || url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname);
  if (!secure || url.username || url.password || url.search || url.hash) {
    throw invalidArgument("baseUrl must use https (http only for localhost) with no credentials, query or fragment.");
  }
  const path = url.pathname.replace(/\/+$/, "");
  return url.origin + (path.endsWith(PREFIX) ? path : path + PREFIX);
}
function systemCodeOf(error) {
  if (!isRecord(error)) return void 0;
  return (isRecord(error.cause) ? error.cause.code : void 0) ?? error.code;
}
function queryOf(input) {
  const entries = Object.entries(toWire(input));
  return `?${new URLSearchParams(entries.filter((entry) => entry[1] !== void 0))}`;
}
function createSend(options, credentials) {
  const root = apiRoot(options.baseUrl);
  const timeoutMs = options.timeoutMs ?? 3e4;
  const doFetch = options.fetch ?? ((input, init) => fetch(input, init));
  if (typeof doFetch !== "function") throw invalidArgument("fetch must be a function.");
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > MAX_TIMEOUT_MS) {
    throw invalidArgument(`timeoutMs must be a whole number of milliseconds from 1 to ${MAX_TIMEOUT_MS}.`);
  }
  return (caller) => async (call) => {
    const { method, input: needs, answers } = OPERATIONS[call.operation];
    const write = method === "POST" && call.operation !== "createSession";
    const input = needs.length || call.input !== void 0 ? inputWith(call.input, needs) : void 0;
    const sends = method === "POST" ? input : void 0;
    const query = method === "GET" && input ? queryOf(input) : "";
    const headers = {
      ...caller,
      accept: "application/json",
      "x-headless-version": API_VERSION
    };
    if (call.session !== void 0) headers["x-headless-session"] = call.session;
    const body = sends === void 0 ? void 0 : encodeBody(sends);
    if (body) headers["content-type"] = "application/json";
    const secrets = [headers.authorization?.split(" ")[1], call.session, headers["x-headless-buyer-ip"]];
    const safe = safeReader([...secrets.filter((secret) => secret !== void 0), ...body?.strings ?? []]);
    const signal = AbortSignal.timeout(timeoutMs);
    let answer;
    try {
      const response = await doFetch(root + call.path + query, {
        method,
        headers,
        body: body?.text,
        ...credentials && { credentials },
        // Following a redirect would hand the credential to wherever it points.
        redirect: "manual",
        signal
      });
      answer = {
        status: response.status,
        requestId: response.headers.get("x-request-id"),
        retryAfter: response.headers.get("retry-after"),
        text: await readAnswer(response)
      };
    } catch (error) {
      const timedOut = signal.aborted;
      const outcome = write ? ` ${call.recover ?? READ_IT_FIRST}` : "";
      throw PostcoReturnsError.from({
        code: timedOut ? "timeout" : "network_error",
        type: "connection_error",
        message: (timedOut ? "The API did not answer in time." : "The API could not be reached.") + outcome,
        systemCode: timedOut ? void 0 : safe.systemCode(systemCodeOf(error)),
        writeMayHaveHappened: write
      });
    }
    if (answer.status >= 400) throw refusal(answer, write, safe);
    const unreadable = (detail) => PostcoReturnsError.from({
      code: "bad_response",
      type: "response_error",
      message: `The API answered HTTP ${answer.status} ${detail}.`,
      status: answer.status,
      requestId: safe.requestId(answer.requestId),
      writeMayHaveHappened: write
    });
    if (answer.status < 200 || answer.status >= 300) throw unreadable("instead of a result");
    if (answer.text === null) throw unreadable("with a body over 1 MB");
    let parsed;
    try {
      parsed = JSON.parse(answer.text);
    } catch {
      throw unreadable("with a body that is not JSON");
    }
    const missing = fault(parsed, answers[answer.status] ?? Object.values(answers)[0]);
    if (missing) throw unreadable(`without a usable ${missing}`);
    return { status: answer.status, data: fromWire(parsed) };
  };
}

// src/client.ts
function createReturnsClient(options) {
  if (!isRecord(options)) throw invalidArgument("createReturnsClient needs { secretKey, baseUrl }.");
  const caller = secretKeyCaller(options.secretKey);
  const sendAs = createSend(options);
  return {
    forCustomer(customer) {
      const send = sendAs(withCustomerIp(caller, customer?.ip));
      return customerClient(send, (token) => returnSession(send, token));
    }
  };
}
function createBrowserReturnsClient(options) {
  if (!isRecord(options)) throw invalidArgument("createBrowserReturnsClient needs { publishableKey, baseUrl }.");
  const caller = publishableKeyCaller(options.publishableKey);
  const send = createSend(options, "omit")(caller);
  return customerClient(send, (token) => returnSession(send, token, "browser"));
}
function customerClient(send, sessionFor) {
  const data = async (call) => (await send(call)).data;
  return {
    getConfiguration: () => data({ operation: "getConfiguration", path: "/configuration" }),
    lookup: (input) => data({ operation: "createSession", path: "/sessions", input }),
    withSession(sessionToken) {
      if (!isHeaderSafe(sessionToken)) {
        throw invalidArgument("withSession needs the session token from lookup or startReturn.");
      }
      return sessionFor(sessionToken);
    }
  };
}

// src/next-action.ts
function isKnownAction(action) {
  return action.kind !== "unknown";
}

// src/required-inputs.ts
function unsupportedInputs(outcome, supported) {
  const inputs = "inputs" in outcome && outcome.inputs || [];
  return inputs.filter((input) => input.required !== false && !supported.includes(input.field)).map((input) => input.field);
}
export {
  API_VERSION,
  PostcoReturnsError,
  createBrowserReturnsClient,
  createReturnsClient,
  isKnownAction,
  isPostcoReturnsError,
  unsupportedInputs
};
