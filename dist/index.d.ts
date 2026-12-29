declare const NEXT_ACTION_KINDS: readonly ["continue_in_hosted_portal", "continue_in_withdrawal_portal", "view_status", "reload_return", "reload_item", "reload_items", "choose_items", "finish_item", "choose_reason", "answer_questions", "provide_images", "provide_note", "choose_method", "choose_replacement", "save_selection", "choose_shipping_method", "edit_from_address", "choose_exchange_shipping", "review_items", "review_quote", "submit_return", "open_store", "validate_cart", "quote_exchange", "save_exchange", "edit_cart", "unavailable", "setup_card", "finish_payment", "pay_balance", "open_checkout"];
declare const NEXT_ACTION_FIELDS: {
    readonly continue_in_hosted_portal: {
        readonly required: readonly [];
        readonly optional: readonly ["step", "code"];
    };
    readonly view_status: {
        readonly required: readonly [];
        readonly optional: readonly ["code"];
    };
    readonly choose_items: {
        readonly required: readonly [];
        readonly optional: readonly ["step"];
    };
    readonly finish_item: {
        readonly required: readonly ["item_id"];
        readonly optional: readonly ["step"];
    };
    readonly choose_reason: {
        readonly required: readonly [];
        readonly optional: readonly ["step", "stage", "code"];
    };
    readonly answer_questions: {
        readonly required: readonly ["stage"];
        readonly optional: readonly ["step", "code", "method"];
    };
    readonly provide_images: {
        readonly required: readonly ["step"];
        readonly optional: readonly ["code"];
    };
    readonly provide_note: {
        readonly required: readonly ["step"];
        readonly optional: readonly ["code"];
    };
    readonly choose_method: {
        readonly required: readonly [];
        readonly optional: readonly ["step", "code", "item_id"];
    };
    readonly choose_replacement: {
        readonly required: readonly [];
        readonly optional: readonly ["step", "item_id"];
    };
    readonly save_selection: {
        readonly required: readonly ["method"];
        readonly optional: readonly [];
    };
    readonly choose_shipping_method: {
        readonly required: readonly [];
        readonly optional: readonly ["step"];
    };
    readonly edit_from_address: {
        readonly required: readonly [];
        readonly optional: readonly ["step"];
    };
    readonly choose_exchange_shipping: {
        readonly required: readonly [];
        readonly optional: readonly ["quote_fingerprint", "confirmations"];
    };
    readonly review_quote: {
        readonly required: readonly [];
        readonly optional: readonly ["shipping_method_id", "step"];
    };
    readonly submit_return: {
        readonly required: readonly ["quote_fingerprint"];
        readonly optional: readonly ["confirmations"];
    };
    readonly save_exchange: {
        readonly required: readonly ["quote_fingerprint"];
        readonly optional: readonly [];
    };
    readonly unavailable: {
        readonly required: readonly [];
        readonly optional: readonly ["step", "code", "message"];
    };
    readonly setup_card: {
        readonly required: readonly ["quote_fingerprint"];
        readonly optional: readonly ["confirmations"];
    };
    readonly finish_payment: {
        readonly required: readonly ["mode"];
        readonly optional: readonly ["step"];
    };
    readonly pay_balance: {
        readonly required: readonly ["mode"];
        readonly optional: readonly ["step"];
    };
    readonly open_checkout: {
        readonly required: readonly ["mode"];
        readonly optional: readonly ["step", "quote_fingerprint", "confirmations"];
    };
    readonly review_items: {
        readonly required: readonly [];
        readonly optional: readonly ["step"];
    };
};
declare const NEXT_ACTION_SCHEMAS: {
    readonly open_checkout: "OpenCheckoutAction";
};
declare const ERROR_TYPES: readonly ["authentication_error", "permission_error", "validation_error", "resource_error", "state_error", "rate_limit_error", "api_error"];
declare const ERROR_CODES: readonly ["address_rejected", "answer_required", "answer_step_not_current", "answers_locked", "answers_rejected", "assistance_required", "buyer_ip_required", "choice_not_reopenable", "claim_create_failed", "claim_empty", "claim_limit_reached", "claim_not_draft", "claim_not_found", "claim_not_pending", "confirmation_required", "connection_not_verified", "contact_required", "declaration_required", "details_rejected", "draft_not_created", "duplicate_answer", "duplicate_photo_ref", "edit_failed", "eu_withdrawal_exists", "evidence_invalid", "evidence_limit", "evidence_required", "fit_step_not_reached", "fit_step_rejected", "gift_return_not_created", "gift_return_not_updated", "gift_returns_support_unavailable", "gift_returns_unavailable", "internal_server_error", "invalid_additional_info", "invalid_address", "invalid_address1", "invalid_address2", "invalid_address_fingerprint", "invalid_answer", "invalid_answers", "invalid_body", "invalid_buyer_info", "invalid_buyer_ip", "invalid_cart_id", "invalid_city", "invalid_claim_reason_id", "invalid_collection_id", "invalid_confirm_address", "invalid_contact", "invalid_content_type", "invalid_country_code", "invalid_credential", "invalid_cursor", "invalid_custom_courier_name", "invalid_customer_email", "invalid_declaration_accepted", "invalid_email", "invalid_exchange_shipping", "invalid_fallback_country_code", "invalid_filters", "invalid_fingerprint", "invalid_first_name", "invalid_from_address", "invalid_in_store_location_id", "invalid_last_name", "invalid_line_item_id", "invalid_line_item_ref", "invalid_line_items", "invalid_locale_code", "invalid_lookup", "invalid_max_price_cents", "invalid_method", "invalid_mode", "invalid_note", "invalid_page", "invalid_phone", "invalid_photo", "invalid_photo_base64", "invalid_photo_ref", "invalid_photo_refs", "invalid_product_id", "invalid_product_info", "invalid_province", "invalid_quote_fingerprint", "invalid_reason_id", "invalid_reason_ref", "invalid_recommendations", "invalid_reference", "invalid_replacement_address", "invalid_resolution_ref", "invalid_revision", "invalid_search", "invalid_selection", "invalid_session", "invalid_shipping_method_id", "invalid_stage", "invalid_state", "invalid_tracking", "invalid_tracking_number", "invalid_unit_ref", "invalid_use_return_address", "invalid_variant_id", "invalid_zip", "item_not_claimable", "item_not_deleted", "item_not_found", "item_not_returnable", "item_not_supported", "item_rejected", "items_not_returnable", "items_rejected", "method_not_accepted", "method_unavailable", "native_returns_unavailable", "no_claimable_items", "no_items_selected", "note_not_accepted", "note_required", "operation_not_allowed", "option_unavailable", "order_not_eligible", "order_not_found", "order_not_verified", "order_unavailable", "photo_not_accepted", "photo_too_large", "photo_unavailable", "photos_not_clearable", "portal_unavailable", "protection_unavailable", "question_unavailable", "quote_changed", "rate_limit_exceeded", "reason_rejected", "reason_required", "reason_step_not_reached", "reason_unavailable", "removal_not_supported", "removal_rejected", "replacement_required", "request_too_large", "resolution_unavailable", "return_already_submitted", "return_not_compatible", "return_not_editable", "return_not_found", "return_not_supported", "shipping_fee_outdated", "shipping_rejected", "shipping_required", "stale_address", "stale_revision", "stale_tracking", "store_exchange_not_supported", "submission_rejected", "submit_failed", "temporarily_unavailable", "tracking_unavailable", "unexpected_field", "unit_unavailable", "unsupported_field", "unsupported_media_type", "upstream_unavailable", "variant_id_not_accepted", "verification_required", "version_not_supported", "version_required", "warranty_claim_not_editable", "warranty_claim_not_found", "warranty_unavailable"];

interface TransportOptions {
    baseUrl: string;
    fetch?: typeof fetch;
    timeoutMs?: number;
}

interface components {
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
interface operations {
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

type KnownNextActionKind = (typeof NEXT_ACTION_KINDS)[number];
type Fields = Omit<Camelize<components["schemas"]["NextAction"]>, "kind">;
type Table = typeof NEXT_ACTION_FIELDS;
type Listed<Kind, Which extends "required" | "optional"> = Kind extends keyof Table ? CamelKey<Table[Kind][Which][number]> & keyof Fields : never;
/** Kinds whose fields depend on each other have a schema of their own. */
type Shaped = typeof NEXT_ACTION_SCHEMAS;
/** One kind with the fields the contract says it carries: some always, some depending on the answer. */
type NextActionOf<Kind extends KnownNextActionKind> = Kind extends keyof Shaped ? Camelize<components["schemas"][Shaped[Kind]]> : {
    kind: Kind;
} & Required<Pick<Fields, Listed<Kind, "required">>> & Pick<Fields, Listed<Kind, "optional">>;
type KnownNextAction = {
    [Kind in KnownNextActionKind]: NextActionOf<Kind>;
}[KnownNextActionKind];
/** A step this SDK version does not know. `rawKind` is what the API sent. */
type UnknownNextAction = {
    kind: "unknown";
    rawKind: string;
};
/** What the API says the customer can do next. Switch on `kind`. */
type NextAction = KnownNextAction | UnknownNextAction;
declare function isKnownAction(action: NextAction): action is KnownNextAction;

type CamelKey<K> = K extends `${infer Head}_${infer Tail}` ? `${Head}${Capitalize<CamelKey<Tail> & string>}` : K;
/** Keys that hold a next action, or a list of them, wherever they appear in an answer. */
type ActionKey = "next_action" | "actions";
/** Where the contract names the kinds a field can hold, the type keeps them, plus `unknown` for a step
 * PostCo adds later. Elsewhere it is any kind. */
type AsAction<V> = V extends readonly (infer E)[] ? AsAction<E>[] : V extends {
    kind: infer Kind;
} ? string extends Kind ? NextAction : Camelize<V> | UnknownNextAction : Camelize<V>;
/** A wire type with camelCase keys. Values, including enum strings, stay as the API sends them. */
type Camelize<T> = T extends readonly (infer E)[] ? Camelize<E>[] : T extends object ? {
    [K in keyof T as CamelKey<K>]: K extends ActionKey ? AsAction<T[K]> : Camelize<T[K]>;
} : T;

/** Every type here is derived from the contract: change that, run `npm run generate`. */

type Schemas = components["schemas"];
type Api<Name extends keyof Schemas> = Camelize<Schemas[Name]>;
type Answered<Op extends keyof operations, Status extends keyof operations[Op]["responses"]> = operations[Op]["responses"][Status] extends {
    content: {
        "application/json": infer Body;
    };
} ? Camelize<Body> : never;
type Money = Api<"Money">;
type Return = Api<"Return">;
type Configuration = Api<"Configuration">;
type ReturnableLine = Api<"ReturnableLine">;
type Item = Api<"Item">;
type Offer = Api<"Offer">;
type Requirements = Api<"Requirements">;
type RequiredInput = Api<"RequiredInput">;
type SavedChoice = Api<"SavedChoice">;
type ShippingMethod = Api<"ShippingMethod">;
type Quote = Api<"Quote">;
type ReturnProgress = Api<"ReturnProgress">;
type ReturnPayment = Api<"ReturnPayment">;
type Answer = Api<"Answer">;
/** The outcomes below are unions: narrow them on `status`. */
type ShippingOutcome = Api<"ShippingOutcome">;
type QuoteOutcome = Api<"QuoteOutcome">;
type SubmissionOutcome = Api<"SubmissionOutcome">;
type SelectionOutcome = Api<"Selection">;
type CheckoutOutcome = Api<"HandoffOutcome">;
type CancellationOutcome = Api<"CancellationOutcome">;
type ConfigurationResult = Answered<"getConfiguration", 200>;
type LookupResult = Answered<"createSession", 201>;
type ReturnResult = Answered<"getReturn", 200>;
type QuestionsResult = Answered<"listReturnQuestions", 200>;
type ItemsResult = Answered<"listItems", 200>;
type ItemResult = Answered<"getItem", 200>;
type ReplacementsResult = Answered<"listReplacements", 200>;
type SelectionResult = Answered<"saveSelection", 201>;
type RemoveResult = Answered<"removeChoice", 200>;
type PrepareShippingResult = Answered<"getShippingMethods", 200>;
type PriceReturnResult = Answered<"reviewQuote", 200>;
type SubmitResult = Answered<"submitReturn", 200>;
type CheckoutResult = Answered<"startHostedCheckout", 200>;
type CancelResult = Answered<"cancelReturn", 200>;
interface StartReturnResult {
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
type LookupInput = Api<"LookupRequest">;
type StartReturnInput = Api<"CreateReturnRequest">;
type SelectItemInput = Api<"CreateItemRequest">;
type ChooseReasonInput = Api<"ReasonRequest">;
type AnswerQuestionsInput = Api<"AnswersRequest">;
type AnswerReturnQuestionsInput = Api<"QuestionsRequest">;
type ListReplacementsInput = Camelize<operations["listReplacements"]["parameters"]["query"]>;
type ChooseResolutionInput = Api<"SelectionRequest">;
type RemoveItemInput = Api<"RemoveRequest">;
type PrepareShippingInput = Api<"ShippingRequest">;
type PriceReturnInput = Api<"QuoteRequest">;
type SubmitInput = Api<"SubmitRequest">;
/** Every mode but `instant_only` needs a `quoteFingerprint`. */
type OpenCheckoutInput = CheckoutBody;
type CancelInput = Api<"CancelRequest">;

/**
 * One customer's journey with one session token. Writes take the return's current `revision` and answer
 * with a new snapshot in `return`; use its `revision` for the next write. No write is ever sent twice.
 * `return.nextAction` names the next step of the whole journey.
 */
interface BrowserReturnSession {
    /**
     * Creates the order's draft, or reopens it. The answer carries a new session token. If it times out,
     * call it again on this object: it reopens the draft the first call may have made.
     */
    startReturn(input?: StartReturnInput): Promise<StartReturnResult>;
    getReturn(returnId: string): Promise<ReturnResult>;
    /** The store's order questions, asked before choosing items. */
    getReturnQuestions(returnId: string): Promise<QuestionsResult>;
    answerReturnQuestions(returnId: string, input: AnswerReturnQuestionsInput): Promise<QuestionsResult>;
    /** Five order lines a page. Pass `items.nextPage` as `page` until it is null. */
    listItems(returnId: string, options?: {
        page?: number;
    }): Promise<ItemsResult>;
    selectItem(returnId: string, input: SelectItemInput): Promise<ItemResult>;
    getItem(returnId: string, itemId: string): Promise<ItemResult>;
    chooseReason(returnId: string, itemId: string, input: ChooseReasonInput): Promise<ItemResult>;
    /** Answers one stage of an item's questions. */
    answerQuestions(returnId: string, itemId: string, input: AnswerQuestionsInput): Promise<ItemResult>;
    /** The variants of a replacement product, with what each one costs the customer. */
    listReplacements(returnId: string, itemId: string, input: ListReplacementsInput): Promise<ReplacementsResult>;
    /** Saves a refund method or a replacement. Anything but `selection.status === "saved"` saved nothing. */
    chooseResolution(returnId: string, itemId: string, input: ChooseResolutionInput): Promise<SelectionResult>;
    removeItem(returnId: string, input: RemoveItemInput): Promise<RemoveResult>;
    /** Saves the chosen items to the return and lists the shipping methods for them. */
    prepareShipping(returnId: string, input: PrepareShippingInput): Promise<PrepareShippingResult>;
    /** Saves the shipping choice and prices the return. */
    priceReturn(returnId: string, input: PriceReturnInput): Promise<PriceReturnResult>;
    /**
     * Narrow on `submission.status`. Only `submitted` and `already_submitted` mean the request exists. On
     * `stale` with code `quote_changed`, show `submission.quote` and ask the customer again.
     */
    submit(returnId: string, input: SubmitInput): Promise<SubmitResult>;
    cancel(returnId: string, input: CancelInput): Promise<CancelResult>;
}
interface ReturnSession extends BrowserReturnSession {
    /**
     * A ticket for PostCo's hosted card page, for the `mode` and fingerprint a next action names. On
     * `ready`, have the customer's browser POST `ticket` to `destination`. Nothing is charged by this call.
     */
    openCheckout(returnId: string, input: OpenCheckoutInput): Promise<CheckoutResult>;
}

interface ReturnsClientOptions extends TransportOptions {
    /** The store's secret key. Server only. */
    secretKey: string;
    /** Where the API is served, such as `https://returns.example.com`. */
    baseUrl: string;
    /** Replaces the global `fetch`. It must honour `init.signal`, or `timeoutMs` does nothing. */
    fetch?: typeof fetch;
    /** Per request, 30000 by default. */
    timeoutMs?: number;
}
interface BrowserReturnsClientOptions extends TransportOptions {
    /** The store's publishable key, starting with `pk_`. */
    publishableKey: string;
}
interface CustomerLookup {
    /** The store's public settings. Needs no session. */
    getConfiguration(): Promise<ConfigurationResult>;
    /** Verifies the customer against one order. The token expires at `session.expiresAt`. Creates nothing. */
    lookup(input: LookupInput): Promise<LookupResult>;
}
interface Customer extends CustomerLookup {
    /** Continues on your server with a token from `lookup` or `startReturn`, for that customer only. */
    withSession(sessionToken: string): ReturnSession;
}
interface BrowserReturnsClient extends CustomerLookup {
    /** Continues with a token from `lookup` or `startReturn`. Keep the token private to the current customer. */
    withSession(sessionToken: string): BrowserReturnSession;
}
interface ReturnsClient {
    /**
     * Required before any call, once per incoming request. `ip` is the customer's own public address as
     * your hosting provider reports it (for example `CF-Connecting-IP` on Cloudflare). Never read it
     * from a header or field the browser can set, and never send your server's address.
     */
    forCustomer(customer: {
        ip: string;
    }): Customer;
}
declare function createReturnsClient(options: ReturnsClientOptions): ReturnsClient;
declare function createBrowserReturnsClient(options: BrowserReturnsClientOptions): BrowserReturnsClient;

type ApiErrorType = (typeof ERROR_TYPES)[number];
/** `usage_error`, `connection_error` and `response_error` come from the SDK. The rest come from the API. */
type PostcoReturnsErrorType = ApiErrorType | "usage_error" | "connection_error" | "response_error";
/** A closed list, so a misspelt comparison does not compile. */
type PostcoReturnsErrorCode = "invalid_argument" | "browser_not_allowed" | "session_replaced" | "network_error" | "timeout" | "bad_response" | (typeof ERROR_CODES)[number] | "unknown";
/**
 * Every failure the SDK throws. Messages are written by the SDK and no field carries a key, session
 * token, email, order, address or the API's free text, so the whole error is safe to log.
 */
declare class PostcoReturnsError extends Error {
    readonly name = "PostcoReturnsError";
    readonly code: PostcoReturnsErrorCode;
    readonly type: PostcoReturnsErrorType;
    /** The API's own word for the error. Read it when `code` is `unknown`. */
    readonly rawCode: string | undefined;
    /** The runtime's word for a network failure, such as `ECONNREFUSED`, where it gives one. */
    readonly systemCode: string | undefined;
    /** HTTP status, absent when no answer arrived. */
    readonly status: number | undefined;
    readonly retryAfterSeconds: number | undefined;
    /** The API's `X-Request-Id`. Quote it when asking PostCo for help. */
    readonly requestId: string | undefined;
    /**
     * True when a write got no clear answer, so it may or may not be saved. Read the return before
     * doing anything else. The SDK never sends a write twice.
     */
    readonly writeMayHaveHappened: boolean;
    /** The request field or header the API refused. */
    readonly param: string | undefined;
    /** Why an order cannot be returned, on `order_not_eligible`. */
    readonly reason: string | undefined;
    /** What the API says to do next, on refusals that have a way forward. */
    readonly nextAction: NextAction | undefined;
    /**
     * The return as it stands now, on `stale_revision`: show the change and use its `revision` without a
     * second read. It is left out when the error is logged or serialised, since it names the order.
     */
    readonly currentReturn: Return | undefined;
    private constructor();
}
/** Also true for an error from a second copy of this package, where `instanceof` is not. */
declare function isPostcoReturnsError(error: unknown): error is PostcoReturnsError;

/** Item and selection answers list `requiredInputs` instead, which this does not read. */
type Outcome = (QuoteOutcome | SubmissionOutcome | CheckoutOutcome) & {
    requiredInputs?: never;
};
/**
 * The required fields a quote, submit or checkout answer asks for that are not in `supported`: what your app
 * can send with the next call. If any, do not follow the answer's `nextAction`, as the same call gets the
 * same answer. An input that does not say `required: false` counts as required.
 */
declare function unsupportedInputs(outcome: Outcome, supported: readonly string[]): string[];

/** The API version this SDK was written against, sent as `X-Headless-Version`. */
declare const API_VERSION = "2027-01-01";

export { API_VERSION, type Answer, type AnswerQuestionsInput, type AnswerReturnQuestionsInput, type BrowserReturnSession, type BrowserReturnsClient, type BrowserReturnsClientOptions, type CancelInput, type CancelResult, type CancellationOutcome, type CheckoutOutcome, type CheckoutResult, type ChooseReasonInput, type ChooseResolutionInput, type Configuration, type ConfigurationResult, type Customer, type Item, type ItemResult, type ItemsResult, type KnownNextAction, type KnownNextActionKind, type ListReplacementsInput, type LookupInput, type LookupResult, type Money, type NextAction, type NextActionOf, type Offer, type OpenCheckoutInput, PostcoReturnsError, type PostcoReturnsErrorCode, type PostcoReturnsErrorType, type PrepareShippingInput, type PrepareShippingResult, type PriceReturnInput, type PriceReturnResult, type QuestionsResult, type Quote, type QuoteOutcome, type RemoveItemInput, type RemoveResult, type ReplacementsResult, type RequiredInput, type Requirements, type Return, type ReturnPayment, type ReturnProgress, type ReturnResult, type ReturnSession, type ReturnableLine, type ReturnsClient, type ReturnsClientOptions, type SavedChoice, type SelectItemInput, type SelectionOutcome, type SelectionResult, type ShippingMethod, type ShippingOutcome, type StartReturnInput, type StartReturnResult, type SubmissionOutcome, type SubmitInput, type SubmitResult, type UnknownNextAction, createBrowserReturnsClient, createReturnsClient, isKnownAction, isPostcoReturnsError, unsupportedInputs };
