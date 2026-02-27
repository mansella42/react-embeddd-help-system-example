/**
 * Generated at build time by scripts/generate-help.js
 * Do not edit by hand.
 */
export const helpContent = {
  "pages.Admin": "# Admin\n\nSystem settings, security options, and administrative controls.\n\n- **General settings**: Organization name, timezone, currency, and language.\n- **Security**: Session timeout, MFA, password policy, and lockout rules.\n- **Notifications & alerts**: Where to send admin alerts and how long to keep logs.\n\nChanges here apply across the application.",
  "pages.Plans": "# Plans\n\nConfigure data plans, pricing, and plan features that subscribers can choose from.\n\n- **Plan details**: Name, ID, and description.\n- **Data & limits**: Data allowance, speed tier, SMS, and voice minutes.\n- **Pricing**: Monthly price, setup fee, billing cycle, and plan status.\n\nPlans can be set to Draft until ready, then set to Active to make them available.",
  "pages.Subscribers": "# Subscribers\n\nUse this page to manage subscriber accounts, contact details, and mobile information.\n\n- **Subscriber information**: Name, email, phone, and account status.\n- **Mobile & device**: IMEI, SIM, device type, and current plan.\n- **Billing & address**: Billing address and payment method.\n\nSave or update each section separately using the buttons at the bottom of each card.",
  "FormSection.billingAddress": "## Billing & address\n\nSet the billing address and preferred payment method (card, bank account, or invoice). This is used for invoices and payment processing.\n\nSave with **Save billing**.",
  "FormSection.dataLimits": "## Data & limits\n\nSet the **Data allowance** in GB, **Speed tier**, and how many **SMS** and **Voice minutes** are included each period. “Unlimited” speed may throttle after the data cap.\n\n**Update limits** to save.",
  "FormSection.generalSettings": "## General settings\n\nSet your **Organization name**, default **Timezone**, **Currency**, and **Language / locale**. These values are used across the app for display and formatting.\n\nSave with **Save settings**.",
  "FormSection.mobileDevice": "## Mobile & device\n\nLink the subscriber to a device using IMEI or device ID and SIM number. Choose the **Device type** (e.g. smartphone, tablet, hotspot) and the **Current plan** assigned to this line.\n\nUse **Update device** to save.",
  "FormSection.notificationsAlerts": "## Notifications & alerts\n\n- **Admin notification email**: Address that receives system and alert emails.\n- **Send alerts for**: Choose which events trigger emails (billing failures, usage thresholds, security events, service issues).\n- **Log retention**: How many days to keep logs before they are removed.\n\n**Save notifications** to apply.",
  "FormSection.planDetails": "## Plan details\n\nDefine the plan **name** and **Plan ID / code** (e.g. for APIs or internal reference). The **Description** is shown to subscribers when they choose a plan.\n\nUse **Save plan** to create or update the plan.",
  "FormSection.pricing": "## Pricing\n\nConfigure **Monthly price** and any **Setup / activation fee**. Choose the **Billing cycle** (monthly, annual, or prepay) and set **Plan status** to Active, Draft, or Retired.\n\n**Save pricing** to apply.",
  "FormSection.security": "## Security\n\n- **Session timeout**: How long (in minutes) before idle users are logged out.\n- **Require MFA for admins**: Turn on to enforce two-factor auth for admin accounts.\n- **Password policy**: Choose strength (e.g. 8+ chars, 12+ mixed, 16+ with symbols).\n- **Lockout**: Number of failed login attempts before the account is temporarily locked.\n\nUse **Update security** to apply.",
  "FormSection.subscriberInfo": "## Subscriber information\n\nEnter the subscriber’s full name, email, and mobile number. Use **Status** to set the account to Active, Suspended, or Cancelled.\n\nSave changes with **Save subscriber** or discard with **Cancel**."
}

export const helpConfig = {
  "enabled": true,
  "keys": {
    "pages.Subscribers": {
      "helpEnabled": true
    },
    "pages.Plans": {
      "helpEnabled": true
    },
    "pages.Admin": {
      "helpEnabled": true
    },
    "FormSection.subscriberInfo": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.mobileDevice": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.billingAddress": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.planDetails": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.dataLimits": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.pricing": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.generalSettings": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.security": {
      "helpEnabled": true,
      "helpDirection": "right"
    },
    "FormSection.notificationsAlerts": {
      "helpEnabled": true,
      "helpDirection": "right"
    }
  }
}

export const guideContent = {
  "Admin": "# Admin guide\n\nThis guide explains the Admin area: organization settings, security, and notifications.\n\n---\n\n## What Admin controls\n\n**Admin** is for system-wide settings that affect how the app behaves and who can do what:\n\n- **General settings** – Organization name, default timezone, currency, and language. These drive how dates, money, and text are shown across the app.\n- **Security** – Session timeout, whether admins must use MFA, password rules, and lockout after failed logins.\n- **Notifications & alerts** – Where to send admin emails and which events trigger alerts (billing, usage, security, outages). Log retention controls how long logs are kept.\n\n---\n\n## How it’s set up\n\nEach section is saved independently. Change **General settings** and click **Save settings**; change **Security** and click **Update security**; change **Notifications & alerts** and click **Save notifications**. There are no per-page “save all” actions.\n\n---\n\n## Typical use\n\n- **Initial setup**: Set organization name, timezone, currency, and language in General settings. Configure security (MFA, password policy, lockout) and notification email + alert types.\n- **Ongoing**: Adjust session timeout, add or remove alert types, or change log retention as needed.\n- **Security review**: Tighten password policy or enable MFA for admins; increase lockout threshold if you see abuse.\n\nUse the **?** next to each section for quick reference on the fields in that section.",
  "Plans": "# Plans guide\n\nThis guide covers how plans work in the system and how to configure them for your subscribers.\n\n---\n\n## What are plans?\n\n**Plans** define what a subscriber gets: data allowance, speed, included SMS and voice minutes, and price. Subscribers are assigned a plan per line (see the Subscribers area). You create and edit plans here; they can be **Active** (available), **Draft** (not yet visible), or **Retired** (no longer offered).\n\n---\n\n## How it’s set up\n\nThe Plans page has three sections:\n\n1. **Plan details** – Name, plan ID/code (for APIs or internal use), and a description shown when subscribers choose a plan.\n2. **Data & limits** – Data (GB), speed tier, and included SMS and voice minutes.\n3. **Pricing** – Monthly price, setup/activation fee, billing cycle (monthly, annual, prepay), and plan status.\n\nSave each section with its own button. Use **Save plan** for details, **Update limits** for data/limits, and **Save pricing** for pricing and status.\n\n---\n\n## Typical flows\n\n- **New plan**: Fill Plan details → Data & limits → Pricing. Keep status **Draft** until ready, then set to **Active**.\n- **Change limits or price**: Edit the relevant section and click the section’s save button.\n- **Retire a plan**: In Pricing, set **Plan status** to **Retired**. Existing subscribers keep the plan until you migrate them.\n\nUse the **?** next to each section for field-level help.",
  "Subscribers": "# Subscribers guide\n\nThis guide explains how the Subscribers area works, how the system is set up, and how to use it for common flows and use cases.\n\n---\n\n## What are subscribers?\n\nIn this system, a **subscriber** is an end user who has an account and one or more lines (mobile numbers or data-only SIMs). Each subscriber has:\n\n- **Profile information**: Name, email, and contact details\n- **Mobile and device info**: IMEI, SIM, device type, and the plan attached to each line\n- **Billing and address**: Where to send invoices and how they pay\n\nSubscribers are the core entity you’ll manage from this section of the app.\n\n---\n\n## How the system is set up\n\n- **Subscribers page** is split into three blocks:\n  1. **Subscriber information** – Identity and status (active, suspended, cancelled).\n  2. **Mobile & device** – Device and SIM linkage, device type, and current plan per line.\n  3. **Billing & address** – Billing address and payment method (card, bank, or invoice).\n\n- Each block is saved separately. Changing “Subscriber information” and clicking **Save subscriber** does not change device or billing; use the buttons in each section to apply only that section’s changes.\n\n- **Status** controls whether the subscriber can use the service: **Active** = normal use, **Suspended** = temporarily disabled, **Cancelled** = no longer a customer.\n\n---\n\n## Typical flows\n\n### Adding a new subscriber\n\n1. Enter **Full name**, **Email**, and **Mobile number** in Subscriber information.\n2. Set **Status** to **Active**.\n3. Click **Save subscriber**.\n4. In Mobile & device, enter **IMEI/device ID** and **SIM number**, choose **Device type** and **Current plan**.\n5. Click **Update device**.\n6. In Billing & address, enter the billing address and **Payment method**, then **Save billing**.\n\n### Changing a subscriber’s plan\n\n1. Open the subscriber (e.g. from a list or search, depending on your app).\n2. In **Mobile & device**, change **Current plan** to the new plan.\n3. Click **Update device**.\n\n### Suspending or cancelling\n\n1. In **Subscriber information**, set **Status** to **Suspended** or **Cancelled**.\n2. Click **Save subscriber**.\n\n---\n\n## Use cases\n\n- **Customer support**: Look up a subscriber by name/email/phone, then update contact details, device, or plan as needed.\n- **Billing**: Update **Billing & address** or **Payment method** when the customer moves or changes payment.\n- **Device swap**: Update **IMEI**, **SIM**, or **Device type** in Mobile & device when the customer gets a new phone or SIM.\n- **Compliance / fraud**: Set **Status** to **Suspended** while investigating, then back to **Active** or **Cancelled** when resolved.\n\nUse the **?** icons next to each section for short, in-context help. This guide is for deeper context and end-to-end flows.",
  "flows.test": "# Test guide\n\nThis guide explains how the Subscribers area works, how the system is set up, and how to use it for common flows and use cases."
}
