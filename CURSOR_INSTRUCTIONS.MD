# Instructions: Port the Help System to Another React Repo

Use this document when you want Cursor to add the **same help system** from this example repository into a **different React project**. The model should compare this repo to the target repo and implement the help system without breaking existing code.

---

## 0. Run the demo first (this repo)

**Before porting the help system into another repository, the user should see the demo in this example repo.**

1. **Install dependencies** (in this repo’s root):
   ```bash
   npm install
   ```

2. **Start the dev server**:
   ```bash
   npm run dev
   ```

3. **Open the app in the browser** at **http://localhost:5173** (or the URL shown in the terminal, often `http://localhost:5173`).

4. **What to try in the demo:**
   - Use the **left sidebar** to switch between **Subscribers**, **Plans**, and **Admin**.
   - On each page, notice the **question-circle (?) icon** next to the page title and next to some section titles—click one to see short in-context help in a popover.
   - At the **bottom of the sidebar**, click **Guides** (book icon) to open the long-form guides panel sliding in from the left; use the **pill tabs** to switch guides and close via the × or by clicking the blurred area.

**Ask the user to confirm:**  
*"Have you run the demo and seen the help icons and the Guides panel? Once you confirm, I’ll move on to adding the same help system to your project."*  
**Do not proceed to section 1 (target repository and implementation) until the user confirms they have seen the demo.**

---

## 1. Get the target repository

**If the user has not already opened or specified the target React repository:**

- **Prompt the user clearly:**  
  *"Which React project should get the help system? Please open that project folder in Cursor (File → Open Folder), or tell me the full path to the repo on your machine. I need to work inside that repo so I can add the help system there."*
- **Do not assume.** The user may not be technical—spell out that they need to **open the correct folder** in Cursor (the app they’re using) so you’re editing the right codebase.
- **Confirm:** Once you’re in the target repo, briefly confirm: *"I’m now working in [path or repo name]. I’ll add the help system here and keep your existing code and behavior intact."*

**If the user has already opened the target repo in Cursor:**  
Say you’re using that open workspace as the target and will implement the help system there.

---

## 2. What the reference system does (this repo)

Use **this repository** (the one containing this `CURSOR_INSTRUCTIONS.MD` file) as the **reference implementation**. The help system has two parts:

### A. In-context help (question-mark icons)

- **Content:** Markdown in `help/pages/` and `help/components/`.
- **Config:** `help.config.yaml` — per-key `helpEnabled` and, for components, `helpDirection: left | right`.
- **Build:** A script reads those files and `help.config.yaml` and writes `src/generated/help.js` (exporting `helpContent` and `helpConfig`).
- **UI:** A **HelpIcon** component shows a question-circle icon; when the user has a given page or section open and that key is enabled in config, the icon appears. Clicking it opens a small popover with the markdown for that key.
- **Wiring:** Pages pass a `pageKey` (e.g. `"Subscribers"`) to a layout component that shows the page title; that layout renders **HelpIcon** with `helpKey={pages.${pageKey}}` so the icon appears next to the title. Section-style components (e.g. **FormSection**) accept an optional `helpKey` (e.g. `FormSection.generalSettings`) and render **HelpIcon** left or right of the section title according to config.

### B. Guides overlay (long-form, slide-in panel)

- **Content:** Markdown in `help/guides/`, including subfolders (e.g. `help/guides/deeper/`, `help/guides/flows/`). Root files like `Subscribers.md` become keys like `Subscribers`; `deeper/test.md` becomes `deeper.test`.
- **Build:** The same script that builds in-context help also builds a `guideContent` object (key → markdown) and includes it in `src/generated/help.js`.
- **UI:** A **Guides** entry (e.g. with a book icon) in the nav/sidebar opens a **GuidesOverlay**: a panel that slides in from the left over the page, with pill tabs for each guide. The panel has a white background; the area to the right of the panel is dimmed and blurred. Clicking that blurred area or an × closes the overlay. Root-level guides (e.g. Subscribers, Plans, Admin) can be defaulted from the current route when opening; guides in subfolders appear in the pills but do not require a matching page/route.
- **Wiring:** The root layout (e.g. **App**) holds overlay open state and renders **GuidesOverlay**; the nav renders a “Guides” control that sets that state to open. The sidebar/nav should be fixed in view (e.g. app height 100vh, main content area scrollable) so the Guides button is always visible at the bottom of the nav.

---

## 3. Reference file layout (this repo)

When porting, use this structure as the blueprint. Adapt paths to the target repo (e.g. if it uses `src/` or another layout).

```
help/
  help.config.yaml          # enable/disable and helpDirection per key
  pages/                    # one .md per page → keys pages.<Name>
    Subscribers.md
    ...
  components/              # FormSection-<instance>.md → FormSection.<instance>
    FormSection-generalSettings.md
    ...
  guides/                  # long-form guides
    Subscribers.md         # root guide key: Subscribers
    Plans.md
    Admin.md
    deeper/                # or flows/, etc. Keys: deeper.test, etc.
      test.md
scripts/
  generate-help.js         # reads help/ + help.config.yaml, writes generated help
src/
  generated/
    help.js                # generated; exports helpContent, helpConfig, guideContent
  components/
    HelpIcon/              # question-circle icon + popover using helpContent/helpConfig
    HelpViewer/            # popover body that renders markdown
    GuidesOverlay/         # slide-in panel + pill tabs + guideContent
    Page/                  # add optional pageKey and render HelpIcon when enabled
    FormSection/           # add optional helpKey and render HelpIcon (left/right from config)
    Sidebar/               # add Guides button at bottom, call onOpenGuides
```

- **package.json:** Add dependency `react-markdown`; add devDependency `js-yaml`. Add scripts: `help:generate` (node script above), and run it before `dev` and `build` (e.g. `"dev": "npm run help:generate && vite"`).
- **App (or root layout):** Import and render **GuidesOverlay**; pass `isOpen` and `onClose`. Pass `onOpenGuides` into the nav/sidebar so the Guides button can open the overlay. Ensure layout is fixed height (e.g. 100vh) with only the main content area scrolling so the nav (and Guides button) stays visible.

---

## 4. Implementation rules in the target repo

- **Do not remove or replace existing features.** Only add:
  - New files (e.g. `help/`, `scripts/generate-help.js`, `src/generated/help.js`, HelpIcon, HelpViewer, GuidesOverlay).
  - New props (e.g. `pageKey`, `helpKey`, `onOpenGuides`) and the minimal UI (icons, buttons, overlay) to support them.
  - New dependencies and scripts.
- **Reuse the target repo’s patterns:** Same bundler (Vite, CRA, etc.), same folder layout, same component style (e.g. if they use CSS modules or Tailwind, match that for new styles). If they don’t have a `scripts/` folder, create it; if they use a different `src` layout, put the generated file and components where they fit.
- **Map their app to the model:** Identify what counts as “pages” (route-level screens) and what counts as “sections” or components that should get optional per-instance help. Add `helpKey` / `pageKey` only where it makes sense; you can start with one page and one section type (e.g. their main layout + one reusable card/section component).
- **Explain every step:** As you create or edit each file, say what you’re adding and why (e.g. “Adding `help.config.yaml` so we can turn help on/off per page and section,” “Wiring `helpKey` into this component so the help icon appears here when enabled”).

---

## 5. Step-by-step porting checklist

Work through these in order; explain each step to the user.

1. **Confirm target repo** (see section 1).
2. **Add dependencies:** `react-markdown`, `js-yaml` (dev). Add `help:generate` script and wire it into `dev` and `build`.
3. **Copy and adapt the build script:** Add `scripts/generate-help.js` from the reference repo. Adjust paths if the target repo uses different directories (e.g. no `src/`). Ensure it writes to a generated file the app can import (e.g. `src/generated/help.js`).
4. **Create help content structure:** Add `help/`, `help/pages/`, `help/components/`, `help/guides/` (and optionally subfolders like `help/guides/flows/`). Add a minimal `help.config.yaml` (one page key, one component key if applicable). Add one or two sample `.md` files so the script has something to generate.
5. **Run the generator:** Run `npm run help:generate` (or the equivalent) and confirm `src/generated/help.js` exists and exports `helpContent`, `helpConfig`, and `guideContent`.
6. **Add HelpIcon and HelpViewer:** Implement components that read from the generated module and show the question-circle icon and a popover with markdown. Style to fit the target app.
7. **Wire in-context help into the app:** In the layout that shows the page title, add an optional `pageKey` prop and render **HelpIcon** with `helpKey={`pages.${pageKey}`}` when that page is active. In any section/card component you want to support, add optional `helpKey` and render **HelpIcon** left or right of the title using `helpConfig.keys[helpKey].helpDirection`.
8. **Add GuidesOverlay:** Implement the slide-in panel, pill tabs (from `guideContent`), and default selection from the current route for root-level guides. Style the panel (white background) and the backdrop (blur only on the area to the right of the panel so the guide is never under the blur).
9. **Add Guides entry and overlay state:** In the main nav/sidebar, add a “Guides” item (e.g. with a book icon) at the bottom. In the root layout, add state for overlay open/close and render **GuidesOverlay**; pass `onOpenGuides` to the nav so clicking Guides opens the overlay. Ensure the app layout keeps the nav fixed and only the main content scrollable so the Guides button is always visible.
10. **Test:** Run the app, open a page and a guide, click help icons and the Guides button, and confirm the overlay closes when clicking the blurred area or ×.

---

## 6. Committing the changes (for the user)

After implementing, **tell the user how to save the work in Git** in simple terms. If they’re not technical, explain that this creates a separate “branch” so the main code is untouched until they’re ready to merge.

**Instructions to give the user (you can copy or adapt this):**

1. **Create a new branch** (so your main line of code stays unchanged):  
   - In the terminal (or Cursor’s terminal), run:  
     `git checkout -b add-help-system`  
   - Explain: *“This creates a branch named `add-help-system`. All the new help files and changes live on this branch.”*

2. **Stage all changes:**  
   - Run:  
     `git add .`  
   - Explain: *“This stages every new and modified file for the next commit.”*

3. **Commit with a clear message:**  
   - Run:  
     `git commit -m "Add help system: in-context help icons and Guides overlay"`  
   - Explain: *“This saves a snapshot of the help system with a short description. Your main branch is still unchanged.”*

4. **Optional—push the branch:**  
   - If they use a remote (e.g. GitHub):  
     `git push -u origin add-help-system`  
   - Explain: *“This uploads the new branch so others can see it or you can open a Pull Request to merge it into the main branch when you’re ready.”*

5. **Remind them:**  
   - *“To switch back to your main branch without the help system, run `git checkout main` (or whatever your main branch is named). To bring the help system back, run `git checkout add-help-system`.”*

---

## 7. Summary for the model

- **Reference:** This repo (where `CURSOR_INSTRUCTIONS.MD` lives) is the reference. Compare its help-related files and behavior to the target repo.
- **Target:** The repo the user wants to add the help system to. If unclear, ask them to open that folder in Cursor and confirm.
- **Goal:** Implement the same two-part help system (in-context icons + Guides overlay) in the target repo without breaking existing behavior. Add only what’s needed; preserve existing code and follow the target repo’s structure and style.
- **Communication:** Explain each file and change as you go, and give the user the branch/commit steps above (or equivalent) so they can commit the work safely.
