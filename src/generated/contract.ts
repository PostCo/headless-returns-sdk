// Generated from the public headless returns OpenAPI contract. Run `npm run generate`; do not edit.

export interface paths {
    "/configuration": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read the public settings the storefront needs before a customer starts
         * @description Retailer credential or public app key. Send no X-Headless-Session, it is not read. Needs the configuration.read permission, which no default grant includes. available is true when the store uses native returns and its return portal is open. Starting a return rechecks this, so a stale answer cannot open a new draft. operations lists the permissions this credential holds. A link or disclaimer that is empty or not safe to show is null. A public app key never gets gift_returns_support_enabled, because it cannot send that form.
         */
        get: operations["getConfiguration"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Verify the customer for one order and open a session
         * @description Wrong contact details and an unknown order give the same 404. Lookup never creates a return. A verified order that this API cannot serve answers 409 verification_required and opens no session. Send the customer to the store's hosted returns portal. The answer carries no URL. Do not retry. 20 calls a minute per address, 300 a minute per store for the retailer credential or 30 for a public app key, and 10 an hour per order. A public app key shares both minute budgets with the gift lookup.
         */
        post: operations["createSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create the draft return for the session's order, or resume it
         * @description Optional body. Replace the session token on 201 (created) or 200 (resumed). Only new drafts use locale_code and fallback_country_code. If awaiting_payment is true, check status without writing. A 409 can mean a non-native shop, withdrawal, incompatible return or a submission that prevents another return. A closed portal blocks new drafts (portal_unavailable) but allows resume.
         */
        post: operations["createReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read the return and any decisions on its pieces */
        get: operations["getReturn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/questions": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        /**
         * Read the store's order questions for the draft
         * @description These are the questions the customer answers before choosing items. No query parameters. A ready answer with next_action answer_questions means nothing is shown but the step is not passed: POST an empty answers list. status is ready when nothing is left to ask and inputs is empty. status is input_required when inputs lists at least one question, and every question in it may be optional. status is blocked when this API cannot go further with the saved answers. A blocked return lists the questions the customer can still change, or none. The response never repeats a saved answer.
         */
        get: operations["listReturnQuestions"];
        put?: never;
        /**
         * Save the answers to the order questions
         * @description Send the latest return.revision and one answer for each question you want to save. Every required question needs an answer, otherwise 400 answer_required. An empty answers list is accepted when every question is optional. Send text for a text question and options for a choice question, never both. A repeated question gives 400 duplicate_answer and a malformed answer gives 400 invalid_answer. A question or option that is not on the list gives 422 question_unavailable or option_unavailable. A stale revision gives 409 stale_revision, so read the questions again before retrying. Nothing is saved when the call is refused. Send only revision and answers as JSON. Extra fields give 400 unexpected_field and a different content type gives 400 invalid_content_type. After a piece is saved, previously answered questions are locked. Send only the missing questions shown for a resumed draft. Locked questions are unavailable. Before any piece is saved, send corrections using the current revision and the original question IDs. Omitted answers retain their saved values.
         */
        post: operations["saveReturnQuestions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{return_id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
            };
            cookie?: never;
        };
        /**
         * List the order's returnable lines, the unfinished items and the saved choices
         * @description Lines are 5 a page, eligible ones first. Each complete bundle set is its own line with bundle metadata and one unit for the whole set. Unsupported bundle rows and lines in another currency are ineligible with code unsupported and continuation.action continue_in_hosted_portal. Read this list again after a selection or removal for fresh distinct unit refs. Pass next_page as page until it is null.
         */
        get: operations["listItems"];
        put?: never;
        /**
         * Start an item from one returnable unit
         * @description Send revision and a current unit_ref from the items list. A complete bundle set is one unit and creates one draft item for the whole set, never separate component items. A replay or stale ref answers 409 unit_unavailable. Read the items list again after selecting for fresh refs.
         */
        post: operations["selectItem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{return_id}/items/{item_id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        /** Read one item and what it still needs */
        get: operations["getItem"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{return_id}/items/{item_id}/reason": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Save the return reason and an optional note
         * @description Use the evidence call to replace photos. Keep saved photos by sending the same reason here.
         */
        post: operations["saveReason"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{return_id}/items/{item_id}/answers": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Answer the store's questions for one stage
         * @description Answer every required question of the current stage in one call. Stage 4 also picks the return method. Find the questions in requirements.required_inputs (field answer). Answering stage 3 clears the prepared Fit step and later answers; answering the Fit step clears stage 4 answers.
         */
        post: operations["saveAnswers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{return_id}/items/{item_id}/replacements": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        /** List the variants of one replacement product with their prices */
        get: operations["listReplacements"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{return_id}/items/{item_id}/selection": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Save the chosen resolution for an item
         * @description 201 with selection.status saved is committed and the unfinished item becomes a saved choice. A 200 saved nothing. An on_store choice is never saved here: hosted_continuation. For a complete bundle set, a refund saves component refunds and the saved list shows one choice for the set; exchanges are not offered. Re-read the items list for fresh unit refs.
         */
        post: operations["saveSelection"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Remove a saved choice or an unfinished item */
        post: operations["removeChoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/shipping": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * List shipping methods for the saved items
         * @description Submits the saved items and prepares the return address. Send the revision alone to list methods. To correct a postal address send the latest address_fingerprint and from_address as well. Use the refreshed rates and choose again if selected_shipping_method_id is gone. A 409 stale_address needs another read before confirming. If status is hosted_continuation with address_edit_unavailable, leave the edit to the hosted portal.
         */
        post: operations["getShippingMethods"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/quote": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Choose a shipping method and price the return
         * @description Saves the shipping choice and returns the quote to show the customer. When quote.payment.needed_now is true the status is payment_required, or hosted_continuation when hosted checkout is not set up or the credential lacks returns.submit. Hosted checkout can save a card for later collection. A balance with timing later can return ready and then amount_owing on submit, leaving the draft open. An eligible even exchange can also carry an optional quote.instant_exchange estimate. It is not part of the fingerprint.
         */
        post: operations["reviewQuote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/submit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Submit the return
         * @description Re-prices the return and submits only if the result matches quote_fingerprint. A changed quote answers status stale with the new quote and nothing is submitted. Repeating a submitted call answers already_submitted. The status is in submission.status, not the HTTP code. While a hosted submission waits for a card, the answer is payment_required with finish_payment, then blocked with view_status once the card is saved, both with code payment_in_progress.
         */
        post: operations["submitReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/checkout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Hand a quoted payment or instant exchange to the hosted checkout
         * @description Returns a short-lived ticket and the hosted destination when the revision is current and the mode still applies. Modes payment and instant re-quote the draft and require the quote_fingerprint of the regular quote, which does not include the optional instant_exchange estimate. mode payment needs a quote that requires checkout at submission. mode instant needs an even quote that takes no payment now and still has a quote.instant_exchange offer. mode instant_only needs the shop to require instant exchange and forbids quote_fingerprint. Use it before shipping, in place of shipping, quote and submit, which answer blocked with instant_exchange_required and this call. It can advance the draft's items step, so it is a write, and the next revision can differ. Pass the opaque ticket to the hosted center by form POST. The hosted server can resolve it for up to 15 minutes. Do not include URLs in the request. Repricing can update the draft. This call does not submit the return or charge the customer. Modes resume and collect reuse the same ticket and hosted handoff to finish a card setup or pay a balance after submission. The hosted page, never this API, takes the card. A redirect back proves nothing: read the return again and trust only payment.status paid.
         */
        post: operations["startHostedCheckout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/returns/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel a return that is waiting for review
         * @description Requires returns.cancel. Offer this action only on a pending_review snapshot with can_cancel set to true. Check the fresh snapshot after a stale result. If a previous call already cancelled this request, the same return stays cancelled even when the original revision is out of date.
         */
        post: operations["cancelReturn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @description The store's public settings. It holds no identifiers, credentials or billing details. */
        Configuration: {
            /** @description True when the store uses native returns and its return portal is open. When false, starting a new return gives 409. */
            available: boolean;
            /**
             * @description The language used when a customer's choice is missing or unsupported. English when the store set none.
             * @example en
             */
            default_locale: string;
            /** @description Language codes a customer may choose. The default language comes first. */
            supported_locales: string[];
            /** @description The permission names granted to this credential. */
            operations: string[];
            /** @description The store's public return policy page. An http or https address, or null when none is set or it is not safe to show. */
            return_policy_link: string | null;
            /** @description Plain text the store shows before a return starts. Show it as text, never as markup. Null when empty. */
            landing_page_disclaimer: string | null;
            /**
             * @description Present as true only when the store uses native returns, its return portal is open, the store allows gift returns and this credential holds the gift_returns permission. Omitted otherwise; treat absence as unavailable for gift returns.
             * @constant
             */
            gift_returns_enabled?: true;
            /**
             * @description Present as true only when gift_returns_enabled is true and the store has a gift returns support email. Omitted otherwise; treat absence as unavailable for gift support requests. The store address is never published.
             * @constant
             */
            gift_returns_support_enabled?: true;
        };
        /** @description The error envelope. A refusal that has a recovery path (type state_error, or any 403 to a public app key) also carries next_action. Branch on error.code, never on message. */
        Error: {
            error: {
                /** @enum {string} */
                type: "authentication_error" | "permission_error" | "validation_error" | "resource_error" | "state_error" | "rate_limit_error" | "api_error";
                code: string;
                message: string;
                /**
                 * @description Optional for order_not_eligible on POST /returns. Otherwise give a general explanation.
                 * @enum {string}
                 */
                reason?: "cancelled" | "payment_not_captured" | "not_fulfilled";
                /** @description The request field or header that failed. */
                param?: string;
                next_action?: components["schemas"]["NextAction"];
                /** @description Sent with 409 stale_revision: the current snapshot, the same one the route's return carries, so show the change without a second read. Warranty claim routes send their claim snapshot, which is the one with type: warranty. A return snapshot has no type. */
                return?: components["schemas"]["Return"] | components["schemas"]["WarrantyClaimSnapshot"];
            };
        };
        /** @description What the client should do next. Branch on kind and treat an unknown kind as view_status. x-known-kinds lists every kind. x-kind-fields lists the fields a kind carries besides kind: required ones are always sent, optional ones depend on the answer. A kind with no entry carries only kind. x-kind-schemas names the exact shape of a kind whose fields depend on each other. step is the hosted portal's step name on a return snapshot, and the item step on an item answer. A kind names a step in the flow of the return it came with: regular, gift or withdrawal. When an operation's own answer carries next_action, follow it rather than return.next_action: the saved return does not know what was just refused or priced, so after a quote it still says review_quote. Before you follow it, check the same answer's inputs: the named call can be the one you just made. If inputs lists a required field your app cannot send, do not repeat the call, and send the customer to the hosted return center. A kind is sent only when the credential holds every operation its calls use: choose_shipping_method and edit_from_address need returns.shipping and returns.quote, choose_items, finish_item, choose_replacement, review_items and answer_questions need items.read and items.write, finish_payment and pay_balance need returns.submit and returns.show. A withdrawal reads its review with returns.show. A public app key is never sent a kind that needs hosted payment or the online store: edit_cart, finish_payment, open_checkout, open_store, pay_balance, quote_exchange, save_exchange, setup_card and validate_cart. Otherwise continue_in_hosted_portal with code operation_not_allowed takes its place. */
        NextAction: {
            /** @description edit_from_address means no method takes the saved postal address: call shipping for address_fingerprint and from_address, then call shipping again with the corrected address. */
            kind: string;
            step?: string;
            stage?: number;
            code?: string;
            /** @description Send it with the answers or the selection. */
            method?: string;
            message?: string;
            /**
             * @description Send it to the checkout call.
             * @enum {string}
             */
            mode?: "payment" | "instant" | "instant_only" | "resume" | "collect";
            /** @description The {item_id} the step is about. */
            item_id?: string;
            /** @description Send it to quote and submit. When review_quote has none, send the method you last quoted with, or call the shipping call if you have not chosen one. */
            shipping_method_id?: string;
            quote_fingerprint?: components["schemas"]["Fingerprint"];
            /** @description Show the customer what they are confirming before the next call. exchange_address is the replacement address; send confirm_address true to submit. */
            confirmations?: "exchange_address"[];
        };
        OpenCheckoutAction: components["schemas"]["QuotedCheckoutAction"] | components["schemas"]["InstantOnlyCheckoutAction"];
        QuotedCheckoutAction: {
            /** @constant */
            kind: "open_checkout";
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            mode: "payment" | "instant";
            quote_fingerprint: components["schemas"]["Fingerprint"];
            step?: string;
            confirmations?: "exchange_address"[];
        };
        Fingerprint: string;
        /** @description Never send quote_fingerprint with this mode. */
        InstantOnlyCheckoutAction: {
            /** @constant */
            kind: "open_checkout";
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            mode: "instant_only";
            step?: string;
        };
        /** @description The return snapshot accompanies return-scoped responses. Send the newest revision on writes that require it. next_action names the next step of the whole journey through this API, from saved state alone. Follow it between operations. An operation's own next_action is about that answer: after review_quote, follow the quote's submit_return. */
        Return: {
            /**
             * @description Opaque signed reference. Use it as the {id} or {return_id} path value.
             * @example opaque-return-ref
             */
            id: string;
            /** @example 9f2c41d07a3b6e58 */
            revision: string;
            /**
             * @description unknown is returned for a status this API version does not map. Treat it as view_status.
             * @enum {string}
             */
            state: "draft" | "pending_review" | "approved" | "received" | "resolving" | "payment_due" | "resolved" | "rejected" | "cancelled" | "unknown";
            native: boolean;
            awaiting_payment: boolean;
            /** @example #1001 */
            order_name: string;
            counts: {
                /** @description Items still being filled in. */
                items: number;
                refunds: number;
                exchanges: number;
            };
            /** @description The step next_action names. Empty when there is nothing left to do but view status. */
            actions: components["schemas"]["NextAction"][];
            next_action: components["schemas"]["NextAction"];
            /**
             * @description Present only when the credential holds returns.cancel and the return can be cancelled here.
             * @constant
             */
            can_cancel?: true;
            /**
             * @description Present only when the credential holds `returns.create`, `items.write` and `returns.submit` and the return is an eligible pending return: native, not a gift, warranty or EU withdrawal flow, and without instant exchange. Absent while editing or on any other state. Check for this literal true before offering an edit.
             * @constant
             */
            can_edit?: true;
            /**
             * @description Present only on a valid edit draft: an update draft whose original is still pending, customer-editable, native and supported for the same shop and order. Absent on an ordinary draft and when the original no longer qualifies. Check for this literal true to keep a customer in edit mode.
             * @constant
             */
            editing?: true;
        };
        WarrantyClaimSnapshot: {
            id: string;
            revision: string;
            /** @constant */
            type: "warranty";
            state: string;
            awaiting_payment: boolean;
            order_name: string;
        };
        LookupRequest: {
            /**
             * @description The order name or id the customer typed.
             * @example #1001
             */
            order: string;
            /** @example customer@example.com */
            email_or_phone: string;
        };
        /** @description Send token as X-Headless-Session. It is bound to one shop, one credential, one order and, when present, the active return id, and expires after 30 minutes. An edit or discard success returns a fresh session token bound to the return in that response; replace the previous token with it. */
        SessionToken: {
            token: string;
            /** Format: date-time */
            expires_at: string;
        };
        /** @description Optional. An empty object or no body is the same as sending neither field. Both fields apply only when a new draft is created. A resumed draft keeps its language and country. */
        CreateReturnRequest: {
            /**
             * @description The customer's language. A code the store supports exactly is saved as that code, with case ignored. Otherwise its base language is tried, so fr-CA saves fr when the store supports fr but not fr-CA. Otherwise the store's default language is saved, then English. A malformed value gives 400 invalid_locale_code.
             * @example fr
             */
            locale_code?: string;
            /**
             * @description An ISO 3166-1 alpha-2 country, such as the country the customer's connection comes from. It is used only when the order has no address and its currency names no country. An unknown code gives 400 invalid_fallback_country_code.
             * @example FR
             */
            fallback_country_code?: string;
        };
        /** @description Reached stages and current decisions on individual units. A completed unit does not confirm that a refund was credited or a parcel shipped. Only the current return read can include downloadable document flags, a hosted label flag, a carrier tracking flag, a pending-label flag, a drop-off finder flag or a custom merchant note; history never includes them. */
        ReturnProgress: {
            /** @description Only stages with a recorded time appear. Values are in UTC. */
            timestamps: {
                /** Format: date-time */
                submitted?: string;
                /** Format: date-time */
                reviewed?: string;
                /** Format: date-time */
                received?: string;
                /** Format: date-time */
                completed?: string;
                /** Format: date-time */
                rejected?: string;
                /** Format: date-time */
                archived?: string;
            };
            /** @description The customer’s return parcel. Delivery by the carrier is separate from the merchant receiving the pieces. This does not describe a replacement shipment. */
            shipment?: {
                /** @enum {string} */
                kind: "mail" | "custom" | "label";
                /** @enum {string} */
                status: "pending" | "label_created" | "dropped_off" | "driver_out_for_pickup" | "in_transit" | "delivered" | "delivery_failed";
                timestamps?: {
                    /** Format: date-time */
                    label_created?: string;
                    /** Format: date-time */
                    dropped_off?: string;
                    /** Format: date-time */
                    picked_up?: string;
                    /** Format: date-time */
                    delivered?: string;
                };
                /**
                 * @description Present only on the current return when it is approved, the shipment kind is label or custom with status pending or label_created, and a combined label and packing slip PDF is available. For a QR return it appears together with qr_code_and_packing_slip only when native also permits printing the stored combined PDF; a printerless QR-only return never includes it. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                label_and_packing_slip?: true;
                /**
                 * @description Present only on the current return for an approved precollection integrated label return needing shipment with a saved QR PNG, a separate servable packing slip and no unpaid fees. It appears alone for a printerless QR drop-off with a separate slip, or together with label_and_packing_slip when native also permits printing the combined PDF. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                qr_code_and_packing_slip?: true;
                /**
                 * @description Present only on the current return for an approved precollection integrated QR return needing shipment with a saved QR PNG and no unpaid fees when the shop requires no packing slip and none is stored. It may appear with printable_label when native permits printing and a saved local label PDF exists. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                qr_code?: true;
                /**
                 * @description Present only on the current return for an approved precollection label or custom return needing shipment with no unpaid fees, no packing slip required or present, native printing permitted and a saved local label PDF available. It may appear alone for a standalone printable label with no QR, or with qr_code on a no-slip QR drop-off. It is never present together with a combined or QR packing slip flag or for a printerless QR-only return. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                printable_label?: true;
                /**
                 * @description Present only on the current return for an approved precollection mail or custom return needing shipment with no QR, no label link or combined label and slip download, cleared fees and a stored standalone servable packing-slip PDF. It is also accepted for an approved precollection integrated label return with hosted_label true when a separate servable stored packing slip is available. It is never present with label_and_packing_slip or a QR drop-off flag. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                packing_slip?: true;
                /** @description Present only on the current approved precollection return for an integrated label or custom return with a ready QR, label, combined or hosted document, or a custom standalone packing slip, as plain-text merchant instructions. HTML-like markup, unsafe control characters and overlong values are omitted. Mail returns use customer_note from GET /returns/{id}/tracking instead. It is never present with drop_off_locations, never a hosted URL, and history never includes it. */
                customer_note?: string;
                /**
                 * @description Present only on the current return for an approved integrated label return needing shipment with a label, a safe existing carrier tracking URL and no unpaid fees, before or after collection. It never carries the URL, a carrier ID or a tracking number. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                carrier_tracking?: true;
                /**
                 * @description Present only on the current return for an approved precollection integrated label return needing shipment with no QR, no unpaid fees and a genuine external provider hosted-label URL from a supported carrier (Janio, RAF or Shiprocket); internal label or storage URLs are never used and no stored label PDF is required. It may appear with packing_slip when a separate servable slip is stored. History never includes this field. It is a boolean, never a URL.
                 * @constant
                 */
                hosted_label?: true;
                /**
                 * @description Present only on the current return for an approved precollection integrated label return needing shipment with no outstanding fee, shipment status pending (before label_created) and no shipment label link, existing label, QR, ready document flag, receipt or history. It is a literal boolean and must not be inferred from a pending parcel status alone. History never includes this field. It is never a URL.
                 * @constant
                 */
                label_pending?: true;
                /**
                 * @description Present only on the current return for an approved precollection integrated drop-off return needing shipment with a ready QR, label, combined or hosted document, no unpaid fees, no merchant customer_note and a safe HTTPS drop_off_url matching the native rule including Sendcloud and the assigned courier. It is mutually exclusive with customer_note, never carries the raw URL, and is never present for pickup, pending-label, prior returns, history, preview or collected cases. It is a boolean, never a URL.
                 * @constant
                 */
                drop_off_locations?: true;
            };
            pieces: {
                /** @description Match the individual saved choice even when two pieces share a line. */
                reference: string;
                /** @description A single numeric line item id. Grouped bundle ids are not used here. */
                line_item_id: string;
                title?: string;
                /** @enum {string} */
                type: "refund" | "exchange";
                method: string;
                /** @enum {string} */
                status: "pending" | "approved" | "received" | "resolved" | "pending_refund" | "pending_exchange" | "rejected" | "completed" | "cancelled";
                /** @description Present only when status is rejected and the merchant recorded a non-blank reason, matching what the hosted return summary shows the customer. */
                reject_reason?: string;
                /**
                 * @description Present when the customer can keep this piece.
                 * @constant
                 */
                keep_item?: true;
            }[];
        };
        /** @description What is owed after submission, read only. Left out unless well formed. Never proof of payment by itself except status paid on a later read. */
        ReturnPayment: {
            /** @enum {string} */
            status: "setup_required" | "setup_pending" | "payment_required" | "payment_pending" | "paid";
            /** @enum {string} */
            kind: "card" | "invoice";
            /** @description Positive. */
            amount?: components["schemas"]["Money"];
            /** @description Send as quote_fingerprint with mode resume (setup_required) or collect (payment_required). */
            fingerprint?: string;
            /** @constant */
            email_sent?: true;
            last4?: string;
            /** @description Only with payment_required and an amount. Signed from the customer's side: replacement and fees are positive, credit and bonus are negative. The rows are in the amount's currency and add up exactly to amount, otherwise the whole field is left out. Built from the saved return, never from an older quote. */
            breakdown?: components["schemas"]["NamedAmount"][];
            /** @description Only with payment_required. The saved items of this return, so a page can match a product picture through the saved row's image_url. No customer details. Entries that fail validation are dropped. */
            items?: {
                line_item_id: string;
                title: string;
                replacement?: string;
                /** @description The saved row's picture. Omitted unless HTTPS. */
                image_url?: string;
            }[];
        };
        /** @description An amount as an integer in the currency's minor unit (cents for USD), with its ISO 4217 code. Never a decimal string. */
        Money: {
            /** @example 1250 */
            cents: number;
            /** @example USD */
            currency: string;
        };
        NamedAmount: {
            name: string;
            amount: components["schemas"]["Money"];
        };
        /** @description The return snapshot and the order questions. Saved answers are never included. */
        QuestionsResult: {
            return: components["schemas"]["Return"];
            questions: {
                /** @enum {string} */
                status: "input_required" | "ready" | "blocked";
                inputs: components["schemas"]["QuestionInput"][];
                /** @description Sent with blocked. The answers rule the order out, so the journey ends here. When inputs is not empty nothing is saved yet, and different answers can still lift it. */
                next_action?: components["schemas"]["NextAction"];
            } & (unknown & unknown & unknown);
        };
        /** @description One order question. Send question back in an answer. */
        QuestionInput: {
            /** @constant */
            field: "answer";
            question: string;
            /** @constant */
            stage: 1;
            title: string;
            /** @enum {string} */
            type: "text" | "single_choice" | "multiple_choice";
            required: boolean;
            options: {
                id: string;
                name: string;
            }[];
        };
        /** @description Only revision and answers are accepted. Use an empty answers list when every question is optional and none is answered. */
        QuestionsRequest: {
            revision: components["schemas"]["Revision"];
            answers: components["schemas"]["Answer"][];
        };
        /**
         * @description Use return.revision from the latest response. A stale write can give 409 or a stale outcome. Reload before asking the customer to confirm again. A completed submission may return already_submitted.
         * @example 9f2c41d07a3b6e58
         */
        Revision: string;
        /** @description Send text for a text question, or options for a choice question, never both. */
        Answer: {
            /** @description The question value of a required_inputs entry with field answer. */
            question: string;
            text?: string;
            options?: string[];
        };
        ReturnableLine: {
            /** @description A numeric order line id, or a comma-joined group of component line ids for a bundle set. Matches selected[].line_item_id. */
            id: string;
            eligible: boolean;
            name: string;
            product_title: string;
            variant_title: string | null;
            sku: string | null;
            image_url: string | null;
            quantity: {
                available?: number;
                selected?: number;
            };
            money: {
                unit_price?: components["schemas"]["Money"];
                tax?: components["schemas"]["Money"];
                discount?: components["schemas"]["Money"];
                total?: components["schemas"]["Money"];
                label?: string;
            };
            /** @description Null when the store hides the deadline. */
            returnable_until: string | null;
            /** @description One entry per selectable unit. A complete bundle set has one entry for the whole set. Each ref is opaque, signed, distinct from the other refs and expires after 30 minutes. Send ref as unit_ref when creating an item. Read this list again after a selection or removal for fresh refs; old refs go stale and answer 409 unit_unavailable. */
            units: {
                /** @description 1 for a bundle set; otherwise 1-based among ordinary units. */
                position: number;
                ref: string;
            }[];
            /** @description Why the line cannot be selected. unsupported marks a bundle set this API cannot handle or a price in another currency, with message null and continuation.action continue_in_hosted_portal. not_returnable, already_selected and no_quantity have continuation null and an optional message from the store. */
            restriction: {
                /** @enum {string} */
                code?: "unsupported" | "not_returnable" | "already_selected" | "no_quantity";
                message?: string | null;
                continuation?: {
                    /** @description continue_in_hosted_portal when a hosted step can handle the line. */
                    action?: string;
                } | null;
            } | null;
            /** @description Present on a recognized complete bundle set, including a selected one. Absent on ordinary lines and on unsupported bundle rows. Each complete set is its own line with one unit for the whole set. */
            bundle?: {
                components: {
                    title: string;
                    quantity: number;
                }[];
                /** @description 1-based position among matching sets. */
                position: number;
                /** @description Number of matching sets. */
                total: number;
                /** @description Matching sets saved or started in this return, counted across every page. */
                in_return?: number;
            };
        };
        Item: {
            /** @description Opaque item reference for the {item_id} path value. */
            id: string;
            /** @description A single numeric line id, or a comma-joined group of component line ids for a bundle draft. A label to show or match, never a request value. */
            line_item_id: string;
            requirements: components["schemas"]["Requirements"];
            /** @description Present when requirements.next_action.kind is choose_method, on the item read and on the reason, evidence and answers responses. The item list and the create response never carry it: read the item. */
            offers?: components["schemas"]["Offer"][];
        };
        /** @description Where one item stands. status ready means the item can be saved. input_required lists required_inputs, hosted_continuation lists gaps, and blocked means this API cannot go further (see next_action.kind). */
        Requirements: {
            /** @enum {string} */
            status: "ready" | "input_required" | "hosted_continuation" | "blocked";
            next_action: components["schemas"]["NextAction"];
            required_inputs: components["schemas"]["RequiredInput"][];
            gaps: components["schemas"]["Gap"][];
            reasons: {
                id: string;
                name: string;
                selected: boolean;
                /** @enum {string} */
                images: "required" | "optional" | "none";
                has_images: boolean;
                /** @description Saved photos. 0 unless this reason is selected. */
                image_count: number;
                /** @description Plain text photo guidance. Only when images is not none. */
                image_instruction?: string;
                /** @enum {string} */
                note: "required" | "optional" | "none";
            }[];
            optional_inputs: components["schemas"]["RequiredInput"][];
        };
        RequiredInput: {
            /**
             * @description fit_step marks the optional prepared Fit step.
             * @example reason
             */
            field: string;
            required?: boolean;
            choices?: string[];
            min?: number;
            /** @description Send it as question in an answer. */
            question?: string;
            title?: string;
            /** @enum {string} */
            type?: "text" | "single_choice" | "multiple_choice";
            options?: {
                id: string;
                name: string;
            }[];
            /** @description Fit columns when field is fit_step. Same shape as fit_step.columns. */
            columns?: components["schemas"]["FitColumn"][];
        };
        /** @description One optional Fit question. asks_value false means direction only. units is null or an array of unit names; measurement is accepted only when asks_value is true and its unit is in units. measured_on and guide may be absent or null. */
        FitColumn: {
            /** @description Send it as column_key in an answer. */
            key: string;
            label: string;
            areas: string[];
            asks_value: boolean;
            units: string[] | null;
            /** @enum {string|null} */
            measured_on?: "body" | "owned_item" | null;
            guide?: components["schemas"]["FitGuide"] | null;
        };
        FitGuide: {
            name: string;
            words: string;
            /** @description An HTTPS picture address, or null. */
            picture_url: string | null;
        };
        Gap: {
            step: string;
            code: string;
        };
        /** @description One way to resolve an item. value and bonus are in the return currency. Pass method to the selection call. Shopify store credit, gift cards and discount codes can include a store credit bonus. Use the returned bonus_status, bonus and total to display the offer. Refunds to the original payment method receive no store credit bonus. A supported complete bundle set offers only refund and store credit methods. It carries no store credit bonus. */
        Offer: {
            /** @enum {string} */
            method: "original_payment_method" | "shopify_store_credit" | "gift_card" | "discount_code" | "same_product" | "advanced" | "on_store";
            /** @enum {string} */
            kind: "refund" | "store_credit" | "exchange";
            return_method_id?: number;
            name: string;
            description?: string | null;
            value: components["schemas"]["Money"];
            bonus: components["schemas"]["Money"];
            bonus_status: string;
            total: components["schemas"]["Money"];
            /** @description Bonus points for an eligible exchange, Shopify store credit, gift card or discount code. Omitted when no points are offered. */
            loyalty_points?: number;
        };
        SavedChoice: {
            /** @description Opaque. Send it to the remove call. Removing a bundle set removes the whole set. */
            reference: string;
            /** @enum {string} */
            type: "refund" | "exchange";
            method: string;
            /** @description A numeric line id, or a comma-joined group of component line ids for a saved bundle refund. Exchanges use one numeric line id. */
            line_item_id: string;
            title: string;
            replacement_title?: string;
        };
        CreateItemRequest: {
            revision: components["schemas"]["Revision"];
            /** @description A units[].ref from the latest items list for one ordinary unit or one complete bundle set. Read the list again after a selection or removal. Old refs go stale and answer 409 unit_unavailable. Expires after 30 minutes. */
            unit_ref: string;
        };
        ReasonRequest: {
            revision: components["schemas"]["Revision"];
            /** @description A reasons[].id from the item requirements. */
            reason_id: string;
            /** @description Only for reasons whose note is required or optional. An empty string clears the note. */
            note?: string;
        };
        AnswersRequest: {
            revision: components["schemas"]["Revision"];
            /** @description Which question stage to answer. It must be the current one. */
            stage: number;
            /** @description Required for stage 4 and refused for other stages. A method from the item offers. */
            method?: string;
            answers: components["schemas"]["Answer"][];
        };
        /** @description Branch on status. Only ready lists variants, and only listed variants are eligible. Match options in group order. The balance is price minus returning_value and bonus. A positive balance is due. */
        ReplacementsResult: components["schemas"]["ReplacementsReady"] | components["schemas"]["CatalogOrReplacementsRefused"];
        ReplacementsReady: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "ready";
            currency: string;
            method: string;
            returning_value: components["schemas"]["Money"];
            product: {
                id?: string;
                title?: string;
            };
            option_groups?: {
                name: string;
                values: string[];
            }[];
            /** @description Option values of the excluded original piece. */
            current_options?: string[];
            variants: {
                /** @description Send it as variant_id to the selection call. */
                id: string;
                product_id?: string;
                title?: string;
                product_title?: string;
                options?: string[];
                image_url?: string | null;
                price: components["schemas"]["Money"];
                bonus: components["schemas"]["Money"];
                balance: components["schemas"]["Money"];
            }[];
        };
        /** @description Nothing to list. next_action names what moves on. */
        CatalogOrReplacementsRefused: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "input_required" | "hosted_continuation" | "blocked" | "unavailable" | "not_offered";
            code?: string;
            next_action: components["schemas"]["NextAction"];
            required_inputs?: components["schemas"]["RequiredInput"][];
            gaps?: components["schemas"]["Gap"][];
        };
        SelectionRequest: {
            revision: components["schemas"]["Revision"];
            /**
             * @description on_store is never saved here. Use the store start call.
             * @enum {string}
             */
            method: "original_payment_method" | "shopify_store_credit" | "gift_card" | "discount_code" | "same_product" | "advanced" | "on_store";
            /** @description Required for exchange methods. A variants[].id from the replacements call. */
            variant_id?: string;
        };
        selectionResult: {
            return: components["schemas"]["Return"];
            selection: components["schemas"]["Selection"];
        };
        /** @description Only saved commits (201). Other outcomes return 200. Unknown outcomes map to unavailable. */
        Selection: components["schemas"]["SelectionSaved"] | components["schemas"]["SelectionInputRequired"] | components["schemas"]["SelectionHosted"] | components["schemas"]["SelectionUnavailable"];
        SelectionSaved: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "saved";
            method: string;
            /** @enum {string} */
            kind: "refund" | "store_credit" | "exchange";
            /** @enum {string} */
            type: "refund" | "exchange";
            /** @description Opaque, send it to the remove call. */
            reference: string;
            revision: string;
            next_action: components["schemas"]["NextAction"];
        };
        SelectionInputRequired: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "input_required";
            code?: string;
            next_action: components["schemas"]["NextAction"];
            required_inputs: components["schemas"]["RequiredInputs"];
            gaps: components["schemas"]["Gaps"];
        };
        RequiredInputs: components["schemas"]["RequiredInput"][];
        Gaps: components["schemas"]["Gap"][];
        SelectionHosted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "hosted_continuation";
            code?: string;
            next_action: components["schemas"]["NextAction"];
            required_inputs: components["schemas"]["RequiredInputs"];
            gaps: components["schemas"]["Gaps"];
        };
        SelectionUnavailable: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "unavailable";
            code: string;
            next_action: components["schemas"]["NextAction"];
            required_inputs?: components["schemas"]["RequiredInputs"];
            gaps?: components["schemas"]["Gaps"];
        };
        RemoveRequest: {
            revision: components["schemas"]["Revision"];
            /** @description A saved[].reference from the items list, a selection reference, or an unfinished item id. */
            reference: string;
        };
        Removed: {
            /** @enum {string} */
            type: "refund" | "exchange" | "item";
            /** @description A numeric line id, or a comma-joined group of component line ids for a removed bundle refund. Exchanges and unfinished items use one numeric line id. */
            line_item_id: string;
        };
        ShippingRequest: {
            revision: components["schemas"]["Revision"];
            /** @description Send with from_address only when the latest shipping list offers an edit. */
            address_fingerprint?: string;
            from_address?: {
                address1: string;
                /** @description Omit to keep it. Null or empty clears it. */
                address2?: string | null;
                /** @description Null or empty where the country needs no city. */
                city: string | null;
                /** @description Omit to keep it. Null or empty clears it, and is refused where the country needs a province, such as the United States. An answer for an address with none shows the country name here. */
                province?: string | null;
                /** @description Null or empty where the country needs no postal code. */
                zip: string | null;
            };
        };
        /** @description The shipping step. It can save changes (it submits the draft items and prepares the address), so it is a write even though it lists options. */
        ShippingOutcome: components["schemas"]["ShippingReady"] | components["schemas"]["ShippingBlocked"] | components["schemas"]["ShippingHosted"];
        ShippingReady: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "ready";
            selected_shipping_method_id?: components["schemas"]["SelectedShippingMethodId"];
            address_fingerprint?: components["schemas"]["AddressFingerprint"];
            from_address: components["schemas"]["FromAddress"];
            replacement_address?: components["schemas"]["ReplacementDestination"];
            can_edit_replacement_address?: components["schemas"]["CanEditReplacementAddress"];
            contact_errors: components["schemas"]["ContactErrors"];
            methods: components["schemas"]["ShippingMethods"];
            unavailable: components["schemas"]["UnavailableMethods"];
            next_action: components["schemas"]["ChooseShippingMethodAction"] | components["schemas"]["OperationRefusedAction"];
        };
        /** @description Present only when the saved method is usable, so it matches an entry in methods. */
        SelectedShippingMethodId: string;
        /** @description Present when the customer can correct the postal address, including after a quote. */
        AddressFingerprint: string;
        /** @description The return-from address (name, street, city, province, zip, country, contact). */
        FromAddress: Record<string, unknown>;
        /** @description Where the replacement ships when that differs from from_address. Same shape as from_address. */
        ReplacementDestination: Record<string, unknown>;
        /** @description true when the customer may change the replacement address on quote. Present only for exchanges, so its presence tells you the return has a replacement. Absent for refunds. */
        CanEditReplacementAddress: boolean;
        ContactErrors: Record<string, unknown>[];
        ShippingMethods: components["schemas"]["ShippingMethod"][];
        ShippingMethod: {
            /** @description Digits only. Send it as shipping_method_id. */
            id: string;
            /** @enum {string} */
            kind: "mail" | "in_store" | "custom" | "label";
            title: string;
            description: string | null;
            badge: string | null;
            courier_name: string | null;
            service_type: string | null;
            /** @description null when there is no amount to show, such as for mail or a custom method with its own fee label. Zero cents means no charge. */
            fee: components["schemas"]["Money"] | null;
            /** @description Display text only. Use fee for amounts. */
            fee_label: string | null;
            selected: boolean;
            /**
             * Format: uri
             * @description HTTPS directory link for an in-store method with no stores to choose. Omitted otherwise, or if the URL fails validation.
             */
            store_list_url?: string;
            /** @description This method can keep a separate delivery address for the replacement. When false, use the return address. */
            supports_replacement_address: boolean;
            /** @description The contact details still missing for this method. Ordinary and gift returns send them as contact on quote. Warranty claims cannot send them: see listWarrantyClaimShippingMethods. A missing phone alone does not hide a method. */
            required_contact_fields: ("first_name" | "last_name" | "email" | "phone")[];
        };
        UnavailableMethods: {
            id: string;
            title: string;
            problems: Record<string, unknown>[];
        }[];
        ChooseShippingMethodAction: {
            /** @constant */
            kind: "choose_shipping_method";
        };
        /** @description Takes the place of a step the credential may not call. */
        OperationRefusedAction: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            kind: "continue_in_hosted_portal";
            /** @constant */
            code: "operation_not_allowed";
        };
        /** @description Nothing can be chosen. code no_shipping_method_available comes with the listing: next_action is edit_from_address while the postal address can still be corrected, otherwise unavailable. Any other code stopped before the listing, and next_action names the call that moves on. */
        ShippingBlocked: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "blocked";
            /** @example no_shipping_method_available */
            code: string;
            address_fingerprint?: components["schemas"]["AddressFingerprint"];
            from_address?: components["schemas"]["FromAddress"];
            replacement_address?: components["schemas"]["ReplacementDestination"];
            can_edit_replacement_address?: components["schemas"]["CanEditReplacementAddress"];
            contact_errors?: components["schemas"]["ContactErrors"];
            methods?: components["schemas"]["ShippingMethods"];
            unavailable?: components["schemas"]["UnavailableMethods"];
            next_action: components["schemas"]["NextAction"];
            messages?: components["schemas"]["Messages"];
        };
        /** @description Shown only for code items_not_returnable. */
        Messages: string[];
        ShippingHosted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "hosted_continuation";
            code: string;
            hosted_continuation: components["schemas"]["HostedContinuation"];
            next_action: components["schemas"]["NextAction"];
        };
        HostedContinuation: {
            /** @constant */
            kind: "continue_in_hosted_portal";
            step: string;
            code?: string;
        };
        /** @description Prices the return. */
        QuoteRequest: {
            revision: components["schemas"]["Revision"];
            /** @description A methods[].id from the shipping call. */
            shipping_method_id: string;
            /** @description The name of a replacement shipping option, for exchanges that offer a choice. */
            exchange_shipping?: string;
            /** @description Only the details required_contact_fields named for the chosen method, each nonempty. Leave the object out to keep the saved contact. */
            contact?: {
                first_name?: string;
                last_name?: string;
                /** Format: email */
                email?: string;
                /** @description 7 to 15 digits, with spaces, brackets, dots and hyphens allowed. */
                phone?: string;
            };
            /** @description Ships the replacement to this address. The country never changes. Leave it out to keep the saved destination. Not together with use_return_address. */
            replacement_address?: {
                address1: string;
                city: string;
                province: string;
                zip: string;
            };
            /**
             * @description Ships the replacement to the return address again. Only true is accepted, and not with replacement_address.
             * @constant
             */
            use_return_address?: true;
        };
        QuoteOutcome: components["schemas"]["QuoteReady"] | components["schemas"]["QuotePaymentRequired"] | components["schemas"]["QuoteHosted"] | components["schemas"]["QuoteInputRequired"] | components["schemas"]["QuoteBlocked"];
        QuoteReady: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "ready";
            quote: components["schemas"]["Quote"];
            /** @constant */
            payment_needed: false;
            next_action: components["schemas"]["SubmitReturnAction"] | components["schemas"]["OperationRefusedAction"];
        };
        /** @description All amounts use Money. Send the fingerprint back on submit. It covers the regular quote's amounts, items and shipping choices. The optional instant_exchange estimate can change independently. */
        Quote: {
            currency: string;
            fingerprint: string;
            /** @description Available for eligible even exchanges with nothing due now, when the credential can open checkout. A public app key never gets it. Start with regular exchange selected. If the customer chooses instant exchange, send mode instant to open hosted review with that choice. For charge_and_refund, show the estimated amount as a refundable deposit charged at checkout. For save_payment_method, checkout saves a card without charging it. The amount is the most the shop can charge if the customer misses the shipping deadline or the store rejects the item. The store can also retain deposit funds to cover an outstanding balance after rejection. */
            instant_exchange?: {
                /** @enum {string} */
                kind: "charge_and_refund" | "save_payment_method";
                amount: components["schemas"]["Money"];
            };
            items: {
                name?: string;
                method: {
                    kind?: string;
                    name?: string;
                };
                credit: components["schemas"]["Money"];
                replacements: {
                    name?: string;
                    amount?: components["schemas"]["Money"];
                }[];
                loyalty_points?: number;
            }[];
            /** @description Signed amounts. A customer credit is positive and a debit is negative. */
            adjustments: components["schemas"]["NamedAmount"][];
            /** @description Tax already included in the credit for returned items. Show it once and never add it to the total. Left out when the shop cannot state it reliably, so a missing value means unknown, not zero. */
            included_tax?: components["schemas"]["Money"];
            fees: components["schemas"]["NamedAmount"][];
            refunds: {
                destination: string;
                title?: string;
                amount: components["schemas"]["Money"];
            }[];
            balance: {
                /**
                 * @description due means the customer owes money. refund means the shop owes.
                 * @enum {string}
                 */
                direction: "even" | "due" | "refund";
                amount: components["schemas"]["Money"];
            };
            payment: {
                /** @description true means hosted checkout is required before submission. It may save a card for a later charge. */
                needed_now: boolean;
                /** @enum {string} */
                timing: "on_submit" | "later" | "none";
                amount?: components["schemas"]["Money"];
                /**
                 * @description invoice_later is present only when needed_now is false and timing is later: nothing is due now and an invoice follows, so show it as due later and not as charged. When action is save_payment_method, open hosted checkout in payment mode to save a card. Here on_submit describes when the customer adds the card. No money is collected during setup. PostCo can charge the saved card later if a balance is due. If action is absent, follow next_action without promising a charge. A later balance alone does not require card setup.
                 * @enum {string}
                 */
                action?: "save_payment_method" | "invoice_later";
            };
            /** @description label_fee is what the customer pays. It is absent when the store pays. */
            shipping: {
                method: {
                    id?: string;
                    kind?: string;
                    title?: string;
                };
                customer_borne: boolean;
                label_fee?: components["schemas"]["Money"];
            };
            /** @description Present for exchanges. requires_address_confirmation true means submit needs confirm_address true. */
            replacement_shipping?: Record<string, unknown> | null;
        };
        SubmitReturnAction: {
            /** @constant */
            kind: "submit_return";
            quote_fingerprint: components["schemas"]["Fingerprint"];
            confirmations?: "exchange_address"[];
        };
        /** @description The price is known and a card is needed to submit. Nothing was submitted and the customer has not left your app yet: next_action is open_checkout in payment mode with quote_fingerprint. */
        QuotePaymentRequired: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "payment_required";
            quote: components["schemas"]["Quote"];
            /** @constant */
            payment_needed: true;
            next_action: components["schemas"]["QuotedCheckoutAction"];
            inputs?: components["schemas"]["Inputs"];
        };
        Inputs: components["schemas"]["CheckoutInput"][];
        CheckoutInput: {
            /** @example shipping_method_id */
            field: string;
            required?: boolean;
        };
        /** @description The customer must go to the hosted portal. quote and payment_needed are present when the price is known and only the payment is hosted, because hosted checkout is not set up, the credential lacks returns.submit or it is a public app key. */
        QuoteHosted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "hosted_continuation";
            /** @example payment_required */
            code: string;
            quote?: components["schemas"]["Quote"];
            payment_needed?: boolean;
            hosted_continuation: components["schemas"]["HostedContinuation"];
            next_action: components["schemas"]["NextAction"];
        };
        QuoteInputRequired: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "input_required";
            code: string;
            inputs: components["schemas"]["Inputs"];
            next_action: components["schemas"]["ChooseShippingMethodAction"] | components["schemas"]["OperationRefusedAction"];
        };
        /** @description next_action names the call that moves on. When inputs lists use_return_address, send it as true with that call: the saved replacement address cannot be used with the methods on offer. */
        QuoteBlocked: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "blocked";
            code: string;
            inputs?: components["schemas"]["Inputs"];
            next_action: components["schemas"]["NextAction"];
            messages?: components["schemas"]["Messages"];
        };
        SubmitRequest: {
            revision: components["schemas"]["Revision"];
            /** @description quote.fingerprint from the quote you showed the customer. */
            quote_fingerprint: string;
            shipping_method_id: string;
            exchange_shipping?: string;
            /** @description Send true only after the customer confirmed the replacement address. Needed when next_action.confirmations has exchange_address. */
            confirm_address?: boolean;
        };
        /** @description Only submitted (and already_submitted, a replay of an earlier submit) means the return is committed. stale, blocked, input_required and payment_required did not submit or charge; they can still have saved the shipping choice, so adopt return.revision from the answer. hosted_continuation means the customer must finish in the hosted portal and nothing was submitted here. Re-read return.state to confirm. */
        SubmissionOutcome: components["schemas"]["SubmissionSubmitted"] | components["schemas"]["SubmissionAlreadySubmitted"] | components["schemas"]["SubmissionStale"] | components["schemas"]["SubmissionBlocked"] | components["schemas"]["SubmissionInputRequired"] | components["schemas"]["SubmissionPaymentRequired"] | components["schemas"]["SubmissionHosted"];
        SubmissionSubmitted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "submitted";
            next_action: components["schemas"]["ViewStatusAction"] | components["schemas"]["OperationRefusedAction"];
        };
        ViewStatusAction: {
            /** @constant */
            kind: "view_status";
        };
        SubmissionAlreadySubmitted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "already_submitted";
            next_action: components["schemas"]["ViewStatusAction"] | components["schemas"]["OperationRefusedAction"];
        };
        SubmissionStale: components["schemas"]["SubmissionRevisionChanged"] | components["schemas"]["SubmissionQuoteChanged"];
        SubmissionRevisionChanged: {
            /** @constant */
            status: "stale";
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            code: "revision_changed";
            /** @description The current revision to retry with. */
            revision: string;
            next_action: components["schemas"]["ReloadReturnAction"] | components["schemas"]["OperationRefusedAction"];
        };
        ReloadReturnAction: {
            /** @constant */
            kind: "reload_return";
        };
        SubmissionQuoteChanged: {
            /** @constant */
            status: "stale";
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            code: "quote_changed";
            /** @description The current revision to retry with. */
            revision: string;
            quote: components["schemas"]["Quote"];
            next_action: components["schemas"]["SubmitReturnAction"] | components["schemas"]["OperationRefusedAction"];
        };
        /** @description Nothing was submitted. next_action names the call that moves on: answer_questions for stage_one_questions, open_checkout for instant_exchange_required, view_status for return_not_editable and payment_in_progress. */
        SubmissionBlocked: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "blocked";
            code: string;
            inputs?: components["schemas"]["Inputs"];
            next_action: components["schemas"]["NextAction"];
            messages?: components["schemas"]["Messages"];
        };
        /** @description Send everything inputs lists with the call next_action names. inputs holds every detail still missing, so more than one can be asked at once. */
        SubmissionInputRequired: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "input_required";
            /**
             * @example confirm_exchange_address
             * @example missing_input
             */
            code: string;
            inputs: components["schemas"]["Inputs"];
            /** @description Present when code is confirm_exchange_address. The address the replacement ships to. */
            address?: Record<string, unknown>;
            next_action: components["schemas"]["SubmitReturnAction"] | components["schemas"]["ReviewQuoteAction"] | components["schemas"]["OperationRefusedAction"];
        };
        ReviewQuoteAction: {
            /** @constant */
            kind: "review_quote";
            shipping_method_id?: string;
        };
        /** @description A card is needed first. With quote, open the checkout next_action names. With code payment_in_progress, a hosted submission already waits for a card and next_action is finish_payment, as on the snapshot. Once the card is saved the answer is blocked with payment_in_progress and view_status. */
        SubmissionPaymentRequired: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "payment_required";
            /** @constant */
            code?: "payment_in_progress";
            quote?: components["schemas"]["Quote"];
            inputs?: components["schemas"]["Inputs"];
            next_action: components["schemas"]["QuotedCheckoutAction"] | components["schemas"]["FinishPaymentAction"] | components["schemas"]["OperationRefusedAction"];
        };
        /** @description Call checkout in resume mode with payment.fingerprint from a read of the return as quote_fingerprint. */
        FinishPaymentAction: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            kind: "finish_payment";
            /** @constant */
            mode: "resume";
            step?: string;
        };
        SubmissionHosted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "hosted_continuation";
            /** @example amount_owing */
            code: string;
            quote?: components["schemas"]["Quote"];
            hosted_continuation: components["schemas"]["HostedContinuation"];
            next_action: components["schemas"]["NextAction"];
        };
        /** @description The hosted checkout handoff. Only ready opens checkout. */
        HandoffOutcome: components["schemas"]["HandoffReady"] | components["schemas"]["HandoffStale"] | components["schemas"]["HandoffUnavailable"];
        HandoffReady: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "ready";
            destination: string;
            /** @description Opaque. */
            ticket: string;
        };
        HandoffStale: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "stale";
            code: string;
            next_action: components["schemas"]["ReloadReturnAction"] | components["schemas"]["OperationRefusedAction"];
        };
        /** @description No ticket. Do what next_action says. When inputs lists confirm_address, send it with the checkout call next_action names. */
        HandoffUnavailable: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "unavailable";
            /** @description A refused quote passes its own code through. */
            code: string;
            inputs?: components["schemas"]["CheckoutInput"][];
            next_action: components["schemas"]["NextAction"];
        };
        /** @description The body must hold exactly revision and nothing else, and no query string. */
        CancelRequest: {
            revision: components["schemas"]["Revision"];
        };
        /** @description cancelled and already_cancelled mean the return is cancelled. hosted_continuation means the customer can only cancel in the hosted portal. stale and unavailable changed nothing. A status outside this list is mapped to unavailable. next_action carries only kind, step and code. */
        CancellationOutcome: components["schemas"]["Cancelled"] | components["schemas"]["AlreadyCancelled"] | components["schemas"]["CancellationStale"] | components["schemas"]["CancellationUnavailable"] | components["schemas"]["CancellationHosted"];
        Cancelled: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "cancelled";
            next_action: components["schemas"]["NextAction"];
        };
        AlreadyCancelled: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "already_cancelled";
            next_action: components["schemas"]["NextAction"];
        };
        CancellationStale: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "stale";
            code: string;
            next_action: components["schemas"]["NextAction"];
        };
        CancellationUnavailable: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "unavailable";
            /** @example return_not_cancellable */
            code: string;
            next_action: components["schemas"]["NextAction"];
        };
        CancellationHosted: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            status: "hosted_continuation";
            code: string;
            next_action: components["schemas"]["NextAction"];
        };
    };
    responses: {
        /** @description A field is missing or malformed. error.param names it. error.code is invalid_<field> for most fields, buyer_ip_required or invalid_buyer_ip for the X-Headless-Buyer-IP header, or version_required or version_not_supported for the X-Headless-Version header. */
        Invalid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description error.code is invalid_credential or invalid_session. */
        Unauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The credential was not granted this operation. error.code is operation_not_allowed. For a public app key, error.code can also be connection_not_verified, and both carry next_action.kind continue_in_hosted_portal. */
        Forbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Too many requests from this address or for this store. Wait Retry-After seconds. */
        RateLimited: {
            headers: {
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description error.code is return_not_found (also for a return outside the session), item_not_found, order_not_found or order_not_verified. */
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description A dependency is down. Retry later. error.code is temporarily_unavailable, upstream_unavailable or photo_unavailable. */
        Unavailable: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The return, and a session token bound to it. */
        ReturnWithSession: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    session: components["schemas"]["SessionToken"];
                    return: components["schemas"]["Return"];
                };
            };
        };
        /** @description The request was understood but not applied. error.code is stale_revision, return_not_supported, return_not_editable, or an action-specific code. Follow error.next_action. On any call with a session, verification_required (next_action.kind continue_in_hosted_portal) means the customer must continue in the store's hosted returns portal, and assistance_required (gift sessions, next_action.kind unavailable) means the customer must contact the store. Neither carries a URL. Do not retry either one. */
        Declined: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The request is valid but cannot be applied, for example order_not_eligible, item_not_returnable or reason_unavailable. */
        Rejected: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description A return snapshot with optional per-piece progress for submitted native returns. */
        ReturnOnly: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    return: components["schemas"]["Return"];
                    progress?: components["schemas"]["ReturnProgress"];
                    payment?: components["schemas"]["ReturnPayment"];
                };
            };
        };
        /** @description The updated item and return. */
        ItemResult: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    return: components["schemas"]["Return"];
                    item: components["schemas"]["Item"];
                };
            };
        };
    };
    parameters: {
        /** @description return.id from a response. */
        ReturnId: string;
        /** @description return.id from a response. */
        ReturnIdForItems: string;
        /** @description item.id from a response. */
        ItemId: string;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getConfiguration: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The store's public settings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "configuration": {
                     *         "available": true,
                     *         "default_locale": "en",
                     *         "supported_locales": [
                     *           "en",
                     *           "fr"
                     *         ],
                     *         "operations": [
                     *           "configuration.read",
                     *           "sessions",
                     *           "returns.create"
                     *         ],
                     *         "return_policy_link": "https://shop.example.com/policies/refund-policy",
                     *         "landing_page_disclaimer": "Items must be unworn and in their original packaging."
                     *       }
                     *     }
                     */
                    "application/json": {
                        configuration: components["schemas"]["Configuration"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
        };
    };
    createSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "order": "#1001",
                 *       "email_or_phone": "customer@example.com"
                 *     }
                 */
                "application/json": components["schemas"]["LookupRequest"];
            };
        };
        responses: {
            /** @description Session opened. The return field describes an ordinary return or is null. A withdrawal conflict includes drafts and does not confirm submission. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "session": {
                     *         "token": "opaque-session-token",
                     *         "expires_at": "2026-12-15T10:30:00Z"
                     *       },
                     *       "order": {
                     *         "name": "#1001"
                     *       },
                     *       "conflict": null,
                     *       "return": null
                     *     }
                     */
                    "application/json": {
                        session: components["schemas"]["SessionToken"];
                        order: {
                            name: string;
                        };
                        /**
                         * @description An EU withdrawal exists on this order and has not been cancelled. A draft also sets this flag.
                         * @enum {string|null}
                         */
                        conflict: "eu_withdrawal" | null;
                        return: components["schemas"]["Return"] | null;
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            /** @description The customer's details matched, but the order must be verified in the hosted portal. No session is opened and no order data is returned. Tell the customer to continue in the store's hosted returns portal. next_action carries no URL. Do not retry. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": {
                     *         "type": "state_error",
                     *         "code": "verification_required",
                     *         "message": "Continue in the hosted portal to verify this order",
                     *         "next_action": {
                     *           "kind": "continue_in_hosted_portal"
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    createReturn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "locale_code": "fr",
                 *       "fallback_country_code": "FR"
                 *     }
                 */
                "application/json": components["schemas"]["CreateReturnRequest"];
            };
        };
        responses: {
            200: components["responses"]["ReturnWithSession"];
            201: components["responses"]["ReturnWithSession"];
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            422: components["responses"]["Rejected"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    getReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["ReturnOnly"];
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
        };
    };
    listReturnQuestions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The draft and its order questions. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "return": {
                     *         "id": "opaque-return-ref",
                     *         "revision": "9f2c41d07a3b6e58",
                     *         "state": "draft",
                     *         "native": true,
                     *         "awaiting_payment": false,
                     *         "order_name": "#1001",
                     *         "counts": {
                     *           "items": 0,
                     *           "refunds": 0,
                     *           "exchanges": 0
                     *         },
                     *         "actions": [
                     *           {
                     *             "kind": "answer_questions",
                     *             "stage": 1,
                     *             "step": "stageOneQuestions"
                     *           }
                     *         ],
                     *         "next_action": {
                     *           "kind": "answer_questions",
                     *           "stage": 1,
                     *           "step": "stageOneQuestions"
                     *         }
                     *       },
                     *       "questions": {
                     *         "status": "input_required",
                     *         "inputs": [
                     *           {
                     *             "field": "answer",
                     *             "question": "gid://app/Question/12",
                     *             "stage": 1,
                     *             "title": "Where did you buy it?",
                     *             "type": "single_choice",
                     *             "required": true,
                     *             "options": [
                     *               {
                     *                 "id": "gid://app/AnswerOption/40",
                     *                 "name": "Online"
                     *               }
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["QuestionsResult"];
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    saveReturnQuestions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "answers": [
                 *         {
                 *           "question": "gid://app/Question/12",
                 *           "options": [
                 *             "gid://app/AnswerOption/40"
                 *           ]
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": components["schemas"]["QuestionsRequest"];
            };
        };
        responses: {
            /** @description The answers are saved. return carries the new revision and questions is read again, so status can change to ready, input_required or blocked. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QuestionsResult"];
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            422: components["responses"]["Rejected"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    listItems: {
        parameters: {
            query?: {
                page?: number;
            };
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Returnable lines, unfinished items and saved choices. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        items: {
                            currency: string;
                            lines: components["schemas"]["ReturnableLine"][];
                            page: number;
                            per_page: number;
                            total: number;
                            next_page: number | null;
                        };
                        /** @description Unfinished items. */
                        selected: components["schemas"]["Item"][];
                        /** @description Finished refund and exchange choices. */
                        saved: components["schemas"]["SavedChoice"][];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    selectItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "unit_ref": "opaque-unit-ref"
                 *     }
                 */
                "application/json": components["schemas"]["CreateItemRequest"];
            };
        };
        responses: {
            /** @description The item was created. Continue with item.requirements.next_action. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        item: components["schemas"]["Item"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            422: components["responses"]["Rejected"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    getItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The item. offers appears once the item is waiting for a method choice. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        item: components["schemas"]["Item"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    saveReason: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "reason_id": "42",
                 *       "note": "Too small"
                 *     }
                 */
                "application/json": components["schemas"]["ReasonRequest"];
            };
        };
        responses: {
            200: components["responses"]["ItemResult"];
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            422: components["responses"]["Rejected"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    saveAnswers: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "stage": 1,
                 *       "answers": [
                 *         {
                 *           "question": "opaque-question-id",
                 *           "options": [
                 *             "opaque-option-id"
                 *           ]
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": components["schemas"]["AnswersRequest"];
            };
        };
        responses: {
            200: components["responses"]["ItemResult"];
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            422: components["responses"]["Rejected"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    listReplacements: {
        parameters: {
            query: {
                method: "same_product" | "advanced";
                product_id?: string;
            };
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The replacement outcome. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        replacements: components["schemas"]["ReplacementsResult"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    saveSelection: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                return_id: components["parameters"]["ReturnIdForItems"];
                /** @description item.id from a response. */
                item_id: components["parameters"]["ItemId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "method": "same_product",
                 *       "variant_id": "1001"
                 *     }
                 */
                "application/json": components["schemas"]["SelectionRequest"];
            };
        };
        responses: {
            /** @description Not saved. selection.status is input_required, hosted_continuation or unavailable. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["selectionResult"];
                };
            };
            /** @description Saved. selection.status is saved. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["selectionResult"];
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    removeChoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "reference": "opaque-saved-reference"
                 *     }
                 */
                "application/json": components["schemas"]["RemoveRequest"];
            };
        };
        responses: {
            /** @description Removed. Use the new return.revision from here on. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        removed: components["schemas"]["Removed"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            422: components["responses"]["Rejected"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    getShippingMethods: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58"
                 *     }
                 */
                "application/json": components["schemas"]["ShippingRequest"];
            };
        };
        responses: {
            /** @description The shipping outcome. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        shipping: components["schemas"]["ShippingOutcome"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    reviewQuote: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "shipping_method_id": "1234"
                 *     }
                 */
                "application/json": components["schemas"]["QuoteRequest"];
            };
        };
        responses: {
            /** @description The quote outcome. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        quote: components["schemas"]["QuoteOutcome"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    submitReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "quote_fingerprint": "0123456789abcdef0123456789abcdef",
                 *       "shipping_method_id": "1234"
                 *     }
                 */
                "application/json": components["schemas"]["SubmitRequest"];
            };
        };
        responses: {
            /** @description The submission outcome. Check submission.status. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        submission: components["schemas"]["SubmissionOutcome"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    startHostedCheckout: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58",
                 *       "mode": "payment",
                 *       "quote_fingerprint": "0123456789abcdef0123456789abcdef"
                 *     }
                 */
                "application/json": {
                    revision: string;
                    /** @enum {string} */
                    mode: "payment" | "instant";
                    /** @description quote.fingerprint from the quote you showed the customer. */
                    quote_fingerprint: string;
                } | {
                    revision: string;
                    /** @enum {string} */
                    mode: "resume" | "collect";
                    /** @description payment.fingerprint from the current return read. */
                    quote_fingerprint: string;
                } | {
                    revision: string;
                    /** @constant */
                    mode: "instant_only";
                };
            };
        };
        responses: {
            /** @description The handoff outcome. Check checkout.status. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        checkout: components["schemas"]["HandoffOutcome"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    cancelReturn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description return.id from a response. */
                id: components["parameters"]["ReturnId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "revision": "9f2c41d07a3b6e58"
                 *     }
                 */
                "application/json": components["schemas"]["CancelRequest"];
            };
        };
        responses: {
            /** @description The cancellation outcome. Committed only when status is cancelled or already_cancelled. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        return: components["schemas"]["Return"];
                        cancellation: components["schemas"]["CancellationOutcome"];
                    };
                };
            };
            400: components["responses"]["Invalid"];
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Declined"];
            429: components["responses"]["RateLimited"];
        };
    };
}
