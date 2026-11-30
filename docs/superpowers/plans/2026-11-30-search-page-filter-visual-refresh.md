# Search Page Filter Visual Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the native Shopify search-page filters, sorting controls, active-filter pills, and mobile filter drawer match the CustomHouse black, purple, lime, and white visual system without changing their behavior.

**Architecture:** Keep Horizon's existing Liquid markup, native facet form, URL parameters, sorting, product counts, grid-density controls, and drawer JavaScript. Extend the search-only stylesheet with selectors scoped through `body:has(.search-page__header)` so collection pages and other facet instances are not affected. Lock the visual contract with source-level Node tests before implementation.

**Tech Stack:** Shopify Horizon Liquid, scoped CSS, Node.js built-in test runner, TypeScript assertions

**Spec:** `docs/superpowers/specs/2026-11-30-search-page-filter-visual-refresh-design.md`

## Global Constraints

- Preserve native Shopify filter and sorting behavior; do not replace the facet form, drawer, URL query handling, or JavaScript.
- Do not change Search & Discovery filter data or merchant product configuration.
- Scope all new styling to the search page through `body:has(.search-page__header)` and its `results-list` descendant.
- Preserve accessible labels, keyboard behavior, focus visibility, disabled states, and minimum mobile touch targets.
- Use the existing search tokens: black `#08090a`, purple `#842bff`, lime `#baff00`, white text, and muted gray.
- Do not hide filter controls with `display: none !important` or weaken existing tests.
- Work only on `development`; do not merge or deploy to production without a separate explicit approval.
- Before any Shopify theme upload, verify the intended draft/test theme and upload only the changed search asset.

## Review Focus

1. Desktop horizontal filter summaries and popovers remain visible, readable, and usable.
2. The mobile filter trigger, drawer, sorting control, and action buttons are readable and touch-friendly.
3. Active-filter pills and clear actions look selected and remain operable.
4. Checkbox, pill, swatch, price-input, hover, open, checked, disabled, and focus states remain visually distinct.
5. Search-scoped selectors do not affect collection pages or other native Horizon components, and reduced-motion behavior remains intact.

---

### Task 1: Add failing search-filter visual-contract tests

**Files:**
- Modify: `tests/search-ui.test.ts`
- Verify: `theme-live-cart/assets/customhouse-search.css`

- [ ] **Step 1: Add a focused native-facet selector test**

Append a test that requires the stylesheet to explicitly cover the native controls used by the current Horizon theme:

```ts
test("search facets style native desktop and mobile controls", () => {
  const styles = readFileSync("theme-live-cart/assets/customhouse-search.css", "utf8");

  assert.match(styles, /body:has\(\.search-page__header\)[\s\S]*results-list/);
  assert.match(styles, /\.facets__summary/);
  assert.match(styles, /\.facets__panel-content/);
  assert.match(styles, /\.facets__inputs-list/);
  assert.match(styles, /\.facets__pill-label/);
  assert.match(styles, /\.price-facet__input/);
  assert.match(styles, /\.sorting-filter/);
  assert.match(styles, /\.facets-toggle__button/);
  assert.match(styles, /\.theme-drawer__dialog/);
  assert.match(styles, /\.facets__drawer-actions/);
  assert.match(styles, /\.facets-remove__pill/);
});
```

- [ ] **Step 2: Add interaction-state and palette assertions**

Add a second test that makes the styling requirement behavioral enough to prevent another partial visual fix:

```ts
test("search facets expose branded interaction and accessibility states", () => {
  const styles = readFileSync("theme-live-cart/assets/customhouse-search.css", "utf8");

  assert.match(styles, /\.facets__panel\[open\]/);
  assert.match(styles, /:hover/);
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /:checked/);
  assert.match(styles, /:disabled|--disabled/);
  assert.match(styles, /var\(--ch-search-purple\)/);
  assert.match(styles, /var\(--ch-search-lime\)/);
  assert.match(styles, /@media screen and \(max-width: 749px\)/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(styles, /display:\s*none\s*!important/);
});
```

- [ ] **Step 3: Run the focused test and verify the expected failure**

Run:

```powershell
node --experimental-strip-types --test tests/search-ui.test.ts
```

Expected: FAIL because the current stylesheet has only a broad facets panel rule and does not explicitly style the native summaries, popovers, price fields, active pills, drawer, or interaction states.

- [ ] **Step 4: Confirm the failure is requirement-related**

The failing assertion must identify one of the missing native facet selectors or states. If it fails because of a path, syntax, or test-runner problem, repair the test harness first and rerun until it fails for the intended missing behavior.

### Task 2: Implement the scoped CustomHouse native-filter visual system

**Files:**
- Modify: `theme-live-cart/assets/customhouse-search.css`
- Test: `tests/search-ui.test.ts`
- Reference only: `theme-live-cart/blocks/filters.liquid`
- Reference only: `theme-live-cart/snippets/list-filter.liquid`
- Reference only: `theme-live-cart/snippets/price-filter.liquid`
- Reference only: `theme-live-cart/snippets/filter-remove-buttons.liquid`
- Reference only: `theme-live-cart/snippets/sorting.liquid`

- [ ] **Step 1: Style the desktop facets toolbar and control groups**

Under the existing search facets rules, add search-scoped selectors for:

- `.facets-block-wrapper`, `.facets__form`, `.facets__filters-wrapper`, and `.facets-controls-wrapper`
- product count and grid-density controls
- `.facets__summary`, including hover, focus-visible, and `.facets__panel[open]` states
- `.sorting-filter`, `.sorting-filter__select-wrapper`, and sorting summary/open state

Use compact dark panels with one-pixel gray borders, a purple hover/open border, lime focus ring, white primary text, and muted secondary text. Keep the horizontal layout and native overflow list unchanged.

- [ ] **Step 2: Style native popovers and filter options**

Add scoped rules for:

- `.facets__panel-content`, `.sorting-filter__options`, and `.facets__inputs-list`
- native `.checkbox`, `.checkbox__label`, `.checkbox__label-text`, and `.icon-checkmark`
- `.facets__pill-label` plus checked, hover, focus, and disabled states
- swatch/image option wrappers without replacing their native swatch colors
- `.price-facet__input`, `.price-facet__label`, and input focus state
- `.show-more__button`, `.clear-filter`, and per-filter clear actions

Checked and active controls use purple as the selected surface and lime as the high-contrast detail/focus color. Disabled options remain visible but muted and non-interactive.

- [ ] **Step 3: Style active-filter pills and global clear actions**

Add scoped rules for:

- `.facets-remove__pill` and its hover/focus state
- `.facets__clear-all-link`, `.facets__clear-all`, and their active states
- active-count bubbles and badges

The pills must remain compact, visibly removable, and consistent with the Creator Content filter language.

- [ ] **Step 4: Style the mobile filter trigger and drawer**

Within the existing `@media screen and (max-width: 749px)` block, style:

- `.facets-toggle`, `.facets-toggle__button`, and the filter-count bubble
- `#filters-drawer .theme-drawer__dialog`
- drawer header, scrollable filter body, vertical filter summaries, sorting select, and dividers
- `.facets__drawer-actions`, `.facets__clear-all`, and `.facets__see-results`

Keep the drawer full-height, preserve scrolling, and give action buttons at least the theme's native minimum touch target. The primary "see results" action uses lime on black; the secondary clear action uses the dark/purple system.

- [ ] **Step 5: Respect reduced motion**

Extend the existing reduced-motion block so newly animated summaries, pills, popovers, and drawer buttons do not transition when the user requests reduced motion.

- [ ] **Step 6: Run the focused test**

Run:

```powershell
node --experimental-strip-types --test tests/search-ui.test.ts
```

Expected: PASS.

- [ ] **Step 7: Inspect the diff for scope and behavior safety**

Run:

```powershell
git diff -- tests/search-ui.test.ts theme-live-cart/assets/customhouse-search.css
```

Confirm there are no Liquid or JavaScript changes, no hidden native controls, and every new rule is search-scoped.

### Task 3: Run repository validation

**Files:**
- Verify: `tests/search-ui.test.ts`
- Verify: `theme-live-cart/assets/customhouse-search.css`

- [ ] **Step 1: Run the full automated test suite**

Run:

```powershell
npm test
```

Expected: all tests pass.

- [ ] **Step 2: Run lint and type checking**

Run:

```powershell
npm run lint
npm run typecheck
```

Expected: both commands exit successfully without weakening configuration.

- [ ] **Step 3: Build the application**

Run:

```powershell
npm run build
```

Expected: the production build exits successfully.

- [ ] **Step 4: Review repository status**

Run:

```powershell
git status --short
```

Confirm the intended work is limited to the approved spec, implementation plan, search test, and search stylesheet. Preserve all pre-existing untracked user files.

### Task 4: Commit, push development, and upload only to the verified test theme

**Files:**
- Add: `docs/superpowers/specs/2026-11-30-search-page-filter-visual-refresh-design.md`
- Add: `docs/superpowers/plans/2026-11-30-search-page-filter-visual-refresh.md`
- Modify: `tests/search-ui.test.ts`
- Modify: `theme-live-cart/assets/customhouse-search.css`

- [ ] **Step 1: Commit only the approved files on `development`**

Run:

```powershell
git add docs/superpowers/specs/2026-11-30-search-page-filter-visual-refresh-design.md docs/superpowers/plans/2026-11-30-search-page-filter-visual-refresh.md tests/search-ui.test.ts theme-live-cart/assets/customhouse-search.css
git commit -m "fix: style search filters for CustomHouse"
```

Expected: one focused commit, with unrelated user files left untouched.

- [ ] **Step 2: Push the validated development branch**

Run:

```powershell
git push origin development
```

Expected: the remote `development` branch contains the validated commit.

- [ ] **Step 3: Verify the Shopify draft/test theme before upload**

Run the authenticated Shopify CLI theme-list command for the configured CustomHouse store. Confirm the exact draft theme ID/name with the merchant-approved development theme before uploading anything. Do not use the live theme ID.

- [ ] **Step 4: Upload only the changed search asset to the verified draft theme**

From `theme-live-cart`, run a targeted Shopify theme push using the verified draft theme ID and only:

```text
assets/customhouse-search.css
```

Expected: Shopify reports that only the search stylesheet was updated on the draft/test theme.

- [ ] **Step 5: Manually verify the draft search page**

Open the draft-theme preview at `/search` and verify:

- desktop horizontal filters and sort control match CustomHouse colors;
- filter popovers open and all options remain readable;
- checked, disabled, hover, and keyboard-focus states are distinct;
- active pills can be removed and clear-all still works;
- price range and sorting update the native URL/results correctly;
- mobile filter trigger opens the branded drawer;
- drawer clear and see-results actions work;
- product cards and non-search collection filters are unchanged.

- [ ] **Step 6: Stop at manual approval**

Report the development commit, validation results, verified draft theme name, and preview URL. Do not merge `development` into `main` and do not deploy the live theme until the user explicitly approves production deployment.

