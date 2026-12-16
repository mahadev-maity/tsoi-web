# HDFC SmartGateway — Customer Web API contract

Aligned with **API_Contract_-_Search.csv** (customer backend). The Next.js app calls **two existing booking APIs** (with `return_url`) plus **one new status API**. HDFC Session / webhooks / API keys remain **backend-only**.

---

## APIs (as per backend contract)

| # | API name | Method | Path | Token | Used by |
|---|----------|--------|------|-------|---------|
| 1 | Booking Save | POST | `v1/booking/save` | Yes | `/checkout` → Pay Now |
| 2 | Pay Now | POST | `v1/booking/payNow` | Yes | `/booking-details` → installment Pay Now |
| 3 | Check Payment Status | POST | `v1/payment/status` | Yes | `/payment-result` after HDFC redirect |

`NEXT_PUBLIC_BK_API_HOST` already includes `/v1`; the client calls `booking/save`, `booking/payNow`, and `payment/status`.

---

## 1. `POST booking/save` (checkout + HDFC)

**Frontend:** `startCheckoutPayment()` → `submitBookingSave(payload, { returnUrl })`.

### Extra field (added for HDFC)

```json
"return_url": "https://customer-web-dev.bharatkarwaan.com/payment-result"
```

All other fields unchanged vs existing booking save contract.

### Expected `response.data` for payment (backend must add to CSV sample)

If the response looks like only this, **the web app cannot redirect to HDFC** (booking is already created on the server):

```json
{
  "booking_number": "BKMXD2DYMC9828",
  "booking_id": 737
}
```

When the client sends `return_url`, the backend must **also** create the HDFC session and return:

Contract CSV still shows only `booking_id` / `booking_number`. For HDFC the web app **requires**:

```json
{
  "booking_number": "BKMXCREN1D5458",
  "booking_id": 717,
  "order_id": "BC69d4b0f929248df9",
  "payment_url": "https://smartgateway.hdfcuat.bank.in/payment-page/order/ordeh_...",
  "expiry": "2026-12-07T04:32:34Z",
  "amount": 315
}
```

`status.msg` example: `"Payment page is ready."` — the client redirects using `payment_url`, not the message text.

Alternatives accepted by the frontend: `payment_links.web`, `paymentUrl`, `orderId`.

Then the browser redirects to `payment_url`.

---

## 2. `POST booking/payNow` (installment + HDFC)

**Frontend:** `startInstallmentPayment()`.

### Request

```json
{
  "booking_id": 2,
  "payment_schedule_id": 1,
  "return_url": "https://customer-web-dev.bharatkarwaan.com/payment-result"
}
```

### Expected `response.data`

Example `response.data`:

```json
{
  "order_id": "BCa1b2c3d4e5f6",
  "payment_url": "https://smartgateway.hdfcuat.bank.in/payment-page/...",
  "expiry": "2026-12-07T11:30:00Z",
  "amount": 122592.27,
  "booking_id": 501,
  "booking_number": "BC-501"
}
```

Note: `status.msg` may still say “Payment successfull.” before the customer pays — treat **`payment_url`** as “session ready”, and **`CHARGED`** from `payment/status` as paid.

---

## 3. `POST payment/status` (new)

**Frontend:** `fetchPaymentStatus({ order_id })` on `/payment-result` (polls until terminal status).

### Request

```json
{
  "order_id": "BC69d4b0f929248df9"
}
```

### Response (per contract)

```json
{
  "order_id": "BC69d4b0f929248df9",
  "status": "CHARGED",
  "booking_id": 717,
  "booking_number": "BKMXCREN1D5458",
  "amount": 315,
  "currency": "INR",
  "message": "Payment is successful."
}
```

| `status` | UI |
|----------|-----|
| `CHARGED` | Success |
| `NEW`, `PENDING_VBV`, `AUTHORIZING`, `AUTHORIZED` | Pending (poll) |
| `AUTHENTICATION_FAILED`, `AUTHORIZATION_FAILED`, `JUSPAY_DECLINED`, `AUTO_REFUNDED` | Failed |

Only treat **`CHARGED`** as paid.

---

## Return URL

Built on the client as `{window.location.origin}/payment-result` in the browser (so **local** uses `http://localhost:<port>/payment-result`). Server-side fallback: `NEXT_PUBLIC_SITE_URL` + `/payment-result`.

| Environment | Example |
|-------------|---------|
| Dev | `https://customer-web-dev.bharatkarwaan.com/payment-result` |
| Local | `http://localhost:4005/payment-result` (HTTPS required on real HDFC UAT redirects) |

Backend must pass the same `return_url` into HDFC Session API.

---

## Sandbox (current)

| Item | Where |
|------|--------|
| HDFC Session API | `https://smartgateway.hdfcuat.bank.in/session` |
| `payment_page_client_id` | `hdfcmaster` |
| Test outcome (typical) | Amount **&lt; 500** → success; **500–699** → failure (HDFC doc) |
| Real money | **No** on UAT |

### Customer web env

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | `return_url` host |
| `NEXT_PUBLIC_BK_API_HOST` | Customer API |
| `NEXT_PUBLIC_PAYMENT_ENV` | `sandbox` (default) or `production` — label only |

### Backend env (you still need)

- [ ] HDFC API key (UAT) in server secrets — **not** in Next.js
- [ ] Session + Order Status base URL → UAT host
- [ ] Webhook URL on customer API (HTTPS, Basic auth user/password)
- [ ] Webhook events: `TXN_CREATED`, `TXN_CHARGED`, `TXN_FAILED`
- [ ] `return_url` hosts whitelisted / reachable from HDFC
- [ ] Implement payment fields on `booking/save` and `booking/payNow` responses
- [ ] Implement `POST payment/status` with HDFC Order GET verification
- [ ] Idempotent booking/payment updates on `CHARGED`

---

## Frontend files

| Area | Path |
|------|------|
| Checkout | `components/checkout/checkout-view.tsx` |
| Installment | `components/account/pay-booking-installment-dialog.tsx` |
| Return page | `app/(checkout)/payment-result/page.tsx` |
| API | `lib/payment/payment-api.ts` |
| Save + return_url | `lib/checkout/checkout.ts` → `submitBookingSave` |

---

## What to confirm with backend

1. Exact `response.data` keys for `payment_url` / `order_id` on save and payNow.
2. Query params HDFC appends on redirect (frontend reads `order_id`, `orderId`).
3. Booking state before `CHARGED` (confirmed vs payment-pending).
4. Production cutover: prod API key, merchant `payment_page_client_id`, prod gateway host.