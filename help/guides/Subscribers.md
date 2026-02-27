# Subscribers guide

This guide explains how the Subscribers area works, how the system is set up, and how to use it for common flows and use cases.

---

## What are subscribers?

In this system, a **subscriber** is an end user who has an account and one or more lines (mobile numbers or data-only SIMs). Each subscriber has:

- **Profile information**: Name, email, and contact details
- **Mobile and device info**: IMEI, SIM, device type, and the plan attached to each line
- **Billing and address**: Where to send invoices and how they pay

Subscribers are the core entity you’ll manage from this section of the app.

---

## How the system is set up

- **Subscribers page** is split into three blocks:
  1. **Subscriber information** – Identity and status (active, suspended, cancelled).
  2. **Mobile & device** – Device and SIM linkage, device type, and current plan per line.
  3. **Billing & address** – Billing address and payment method (card, bank, or invoice).

- Each block is saved separately. Changing “Subscriber information” and clicking **Save subscriber** does not change device or billing; use the buttons in each section to apply only that section’s changes.

- **Status** controls whether the subscriber can use the service: **Active** = normal use, **Suspended** = temporarily disabled, **Cancelled** = no longer a customer.

---

## Typical flows

### Adding a new subscriber

1. Enter **Full name**, **Email**, and **Mobile number** in Subscriber information.
2. Set **Status** to **Active**.
3. Click **Save subscriber**.
4. In Mobile & device, enter **IMEI/device ID** and **SIM number**, choose **Device type** and **Current plan**.
5. Click **Update device**.
6. In Billing & address, enter the billing address and **Payment method**, then **Save billing**.

### Changing a subscriber’s plan

1. Open the subscriber (e.g. from a list or search, depending on your app).
2. In **Mobile & device**, change **Current plan** to the new plan.
3. Click **Update device**.

### Suspending or cancelling

1. In **Subscriber information**, set **Status** to **Suspended** or **Cancelled**.
2. Click **Save subscriber**.

---

## Use cases

- **Customer support**: Look up a subscriber by name/email/phone, then update contact details, device, or plan as needed.
- **Billing**: Update **Billing & address** or **Payment method** when the customer moves or changes payment.
- **Device swap**: Update **IMEI**, **SIM**, or **Device type** in Mobile & device when the customer gets a new phone or SIM.
- **Compliance / fraud**: Set **Status** to **Suspended** while investigating, then back to **Active** or **Cancelled** when resolved.

Use the **?** icons next to each section for short, in-context help. This guide is for deeper context and end-to-end flows.
