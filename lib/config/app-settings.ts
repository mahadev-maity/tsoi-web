export const appSettings = {
  appTitle: "TSOI Customer",
  /** 10-digit Indian mobile without country code */
  mobilePattern: /^[6-9]\d{9}$/,
  /** Indian mobile with optional +91 country code */
  indianPhonePattern: /^(?:\+91)?[6-9]\d{9}$/,
  /** Allowed characters while typing (optional leading +, then digits only) */
  indianPhoneInputPattern: /^\+?\d*$/,
  indianPhoneMaxLength: 10,
  indianPhoneWithCountryCodeMaxLength: 13,
  emailPattern:
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\d{1,3}\.){3}\d{1,3}|\[(([0-9]{1,3}\.){3}[0-9]{1,3})\]|(([a-zA-Z\d-]+\.)+[a-zA-Z]{2,}))$/,
  /** Page size for all `first` / `rows` list APIs (bookings, search, reviews, load-more). */
  rowsPerPage: 25,
  /**
   * Booking search listing load-more: append every API row (no dedupe by category id).
   * Turn off when the API guarantees unique `fleet_owner_vehicle_city_booking_category_id`.
   */
  bookingSearchListAllowDuplicateRows: true,
  ajaxTimeout: 300_000,
  /** HTTP-only / document.cookie session keys */
  cookieKeys: {
    authAccess: "bhatkn_customer_access",
    authRefresh: "bhatkn_customer_refresh",
    profileName: "bhatkn_customer_profile_name",
    profileImage: "bhatkn_customer_profile_image",
    /** Short-lived Apple redirect POST → callback handoff (httpOnly). */
    appleAuthHandoff: "bhatkn_apple_auth_handoff",
    /** Last booking filter trip tab — SSR hint (mirrors localStorage / search). */
    bookingFilterCategory: "bhatkn_booking_filter_category",
    /** Last account sidebar section — SSR hint (mirrors sessionStorage). */
    accountSidebarTab: "bhatkn_account_sidebar_tab",
    /** Last bookings list tab — SSR hint (mirrors sessionStorage). */
    accountBookingsTab: "bhatkn_account_bookings_tab",
  },
  /** Browser storage keys — persisted search (local) vs active flow search (session). */
  storageKeys: {
    browserId: "browser-id",
    sessionId: "session-id",
    otpRemainingTime: "otp_remaining_time",
    profileOtpResendPrefix: "profile_otp_resend",
    /** Last search — survives new tabs / visits (home filter + results). */
    bookingSearchPersisted: "bhatkn_booking_search_payload",
    /** Per-category home filter drafts + last-active trip tab (each tab restores its own search). */
    bookingFilterCommon: "bhatkn_booking_filter_common",
    /** Current tab booking flow (listing → review → checkout). */
    bookingSearchFlow: "bhatkn_booking_flow_search_payload",
    bookingSavePayload: "bhatkn_booking_save_payload",
    /** Package review → checkout/confirmation trip chrome (meta, includes, add-ons). */
    bookingPackageCheckoutSnapshot: "bhatkn_booking_package_checkout_snapshot",
    /** Listing row context for review (local slab / airport labels). */
    bookingListingTripContext: "bhatkn_booking_listing_trip_context",
    bookingConfirmationId: "bhatkn_booking_confirmation_id",
    /** HDFC return handoff (order id, flow, booking id). */
    paymentReturnContext: "bhatkn_payment_return_context",
    /** Last payment `order_id` for `/payment-result` reload (survives after status verify). */
    paymentOrderHandoff: "bhatkn_payment_order_handoff",
    /** Cached `payment/status` for reload until re-fetched. */
    paymentStatusSnapshot: "bhatkn_payment_status_snapshot",
    bookingCheckoutLockExpires: "bhatkn_booking_checkout_lock_expires",
    bookingCheckoutInventoryLockId: "bhatkn_booking_checkout_inventory_lock_id",
    packageRecentSearches: "bhatkn_package_recent_searches",
    /** Last 3 cities per trip tab + last 3 Google places picked in the booking filter. */
    bookingRecentPicks: "bhatkn_booking_recent_picks",
    /** Session cache for Google Places Autocomplete queries (reduces repeat API calls). */
    placeAutocompleteCache: "bhatkn_place_autocomplete_cache",
    /** Review traveller contact fields (sessionStorage; fills gaps when profile has none). */
    guestTravellerDraft: "bhatkn_guest_traveller_draft",
    /** Apple Sign In OAuth state (sessionStorage). */
    appleAuthState: "bhatkn_apple_auth_state",
    /** One-time Apple form POST handoff (sessionStorage; cross-site POST cannot set Lax cookies). */
    appleAuthHandoff: "bhatkn_apple_auth_handoff",
    /** Account sidebar tab (profile / bookings / …) — survives refresh in session. */
    accountSidebarTab: "bhatkn_account_sidebar_tab",
    /** Bookings panel tab (upcoming / cancelled / completed). */
    accountBookingsTab: "bhatkn_account_bookings_tab",
  },
} as const;
