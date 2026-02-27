# React Embedded Example

A simple React app with a left sidebar and three pages: **Subscribers**, **Plans**, and **Admin**. Built with a component-style setup and reusable UI components.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Structure

- **`src/components/`** – Reusable UI components (exported via `src/components/index.js`):
  - **Page** – Page layout with title and description
  - **FormSection** – Card-style section with heading
  - **FormRow** – Horizontal row of form fields
  - **FormGroup** – Label + form control wrapper
  - **FormActions** – Button group for section actions
  - **Button** – Primary/secondary button
  - **Sidebar** – Left navigation with Subscribers, Plans, Admin links
- **`src/pages/`** – Route-level pages that compose the components:
  - **Subscribers** – Subscriber info, mobile/device details, billing & address
  - **Plans** – Plan details, data/limits, pricing
  - **Admin** – General settings, security, notifications & alerts

## Help system

Help is **generated at build time** into `src/generated/help.js` (one object for content, one for config). This keeps content out of the runtime bundle and makes it easy to reuse for LLM/docs pipelines.

- **Content**: Markdown files under `help/pages/` and `help/components/`. Naming: `Subscribers.md` → key `pages.Subscribers`; `FormSection-generalSettings.md` → key `FormSection.generalSettings`. Each area can have its own help (e.g. `FormSection.generalSettings` vs `FormSection.security`).
- **Config**: `help.config.yaml` controls which keys have help enabled and, for components, icon position:
  - `help.keys["pages.Subscribers"].helpEnabled` – show help icon on that page (icon to the right of the title).
  - `help.keys["FormSection.generalSettings"].helpEnabled` and `helpDirection: left | right` – show icon and place it left or right of the section title.
- **Regenerate**: Run `npm run help:generate` (or run `npm run dev` / `npm run build`; they run it automatically). The app uses `HelpIcon` with a `helpKey` prop; pages pass `pageKey` to `Page`, and sections pass `helpKey` to `FormSection`.

**Guides (long-form help)**  
- **Guides** in the bottom-left of the sidebar opens a slide-over panel from the left with a wider reading area. Content comes from markdown in `help/guides/` (e.g. `Subscribers.md`, `Plans.md`, `Admin.md`). The overlay has pill-style tabs for each guide; the default tab is the page you’re on (e.g. on Subscribers → Subscribers guide opens first). Use this for context, setup, typical flows, and use cases. Close via the × or by clicking the backdrop.
