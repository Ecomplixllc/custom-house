# PitchPrint Swedish Localization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Localize every supported native PitchPrint label and every Custom House layout label used by the public and Creator editors while preserving English selection and all design/cart/submission contracts.

**Architecture:** A deterministic, locale-aware language override bundle will be loaded before each `PitchPrintClient` instance and will deep-merge verified PitchPrint dictionary keys into existing `PPCLIENT.langEdits`. The external v10.84 layout template will use direct bilingual copy for Custom House-only labels instead of relying on an early DOM text walk. The same tested override bundle will be shipped to the theme, Creator extension, and as a ready-to-paste PitchPrint Admin file; exact-copy tests prevent drift.

**Tech Stack:** Shopify Liquid, browser JavaScript, PitchPrint v10.84, Node test runner, Shopify CLI.

**Spec:** `C:/Users/jpcho/.codex/attachments/129c5232-0827-4d46-bee3-1e0f605dd1d9/Pasted text.txt`

## Global Constraints

- Swedish (`sv`, including regional forms such as `sv-SE`) is the default; explicit English remains `en`.
- Use only documented `langCode` and `PPCLIENT.langEdits` behavior and keys verified in PitchPrint's official language repository.
- Preserve existing layout structure, classes, IDs, event handlers, canvas/design behavior, saved projects, cart handoff, Creator submission, prices, variants, metafields, API contracts, authentication, and database data.
- Do not deploy or replace an external PitchPrint layout without authenticated access, a backup, and verified assignment compatibility.
- Deploy only PitchPrint localization files that actually change.

## Review Focus

- `sv-SE`, `sv_SE`, empty, and unsupported locales must resolve to `sv`; explicit `en-*` must resolve to `en`.
- Existing `PPCLIENT.langEdits`, including nested `modules`, must survive the Swedish merge unchanged except for intentional translated keys.
- English must receive no Swedish override values.
- Public and Creator launch paths must apply locale configuration before client construction, including existing-design edit mode.
- Custom template labels must be bilingual without changing element IDs, commands, bindings, or public/Creator flow differences.

---

### Task 1: Shared PitchPrint language bundle

**Files:**
- Create: `pitchprint-localization/customhouse-pitchprint-language.js`
- Create: `theme-live-cart/assets/customhouse-pitchprint-language.js`
- Create: `extensions/customhouse-creator-storefront/assets/customhouse-pitchprint-language.js`
- Test: `tests/pitchprint-localization.test.ts`

**Interfaces:**
- Produces: `window.CustomHousePitchPrintLocalization.normalizeLocale(value)`, `.editsFor(locale)`, and `.apply(clientGlobal, locale)`.
- Produces: a deep merge of verified Swedish root and nested module keys without mutation of stored IDs or English behavior.

- [ ] **Step 1: Write failing behavioral tests for locale normalization, English no-op behavior, Swedish key coverage, nested merge preservation, and byte-identical deployed copies.**
- [ ] **Step 2: Run `node --experimental-strip-types --test tests/pitchprint-localization.test.ts` and verify the tests fail because the bundle does not exist.**
- [ ] **Step 3: Implement the minimal shared bundle and copy it unchanged to the theme and extension assets.**
- [ ] **Step 4: Re-run the focused test and verify it passes.**

### Task 2: Creator editor initialization

**Files:**
- Modify: `extensions/customhouse-creator-storefront/blocks/creator-dashboard.liquid`
- Modify: `extensions/customhouse-creator-storefront/assets/customhouse-dashboard.js`
- Test: `tests/creator-dashboard.test.ts`

**Interfaces:**
- Consumes: `window.CustomHousePitchPrintLocalization.apply(clientGlobal, locale)` from Task 1.
- Produces: exact Shopify CDN URL loading and Swedish/English label application before `new PitchPrintClient(...)` for new and edited Creator projects.

- [ ] **Step 1: Add failing tests proving the locale asset URL is provided, loaded before client construction, full Swedish edits are merged, and explicit English remains English.**
- [ ] **Step 2: Run the Creator localization tests and verify the expected failures.**
- [ ] **Step 3: Add the exact asset URL, loader, and pre-construction application while preserving all client options and project/design IDs.**
- [ ] **Step 4: Re-run the focused Creator tests and verify they pass.**

### Task 3: Public editor initialization

**Files:**
- Modify: `theme-live-cart/snippets/customhouse-pitchprint-locale.liquid`
- Test: `tests/pitchprint-localization.test.ts`

**Interfaces:**
- Consumes: the theme copy of `customhouse-pitchprint-language.js` from Task 1.
- Produces: blocking locale bundle load and `PPCLIENT.langCode`/`langEdits` setup before Shopify's PitchPrint client code in `content_for_header`.

- [ ] **Step 1: Add a failing behavioral/source-boundary test for asset ordering and Swedish/English application.**
- [ ] **Step 2: Run the focused test and verify it fails.**
- [ ] **Step 3: Load the bundle and apply it after normalized `langCode` assignment without changing public product/cart behavior.**
- [ ] **Step 4: Re-run the focused test and verify it passes.**

### Task 4: v10.84 Custom House layout localization

**Files:**
- Modify: `pitchprint-template-v10.84-CREATOR-SUBMIT-DRAFT-FIX.txt`
- Create: `pitchprint-localization/pitchprint-admin-custom-javascript-v10.84-sv.js`
- Test: `tests/pitchprint-localization.test.ts`
- Test: `tests/pitchprint-creator-flow-template.test.ts`

**Interfaces:**
- Consumes: normalized locale and full native edits from Task 1.
- Produces: direct bilingual copy for layout-only labels and ready-to-paste Admin custom JavaScript that merges rather than replaces existing customization.

- [ ] **Step 1: Add failing tests for the English labels reproduced live (`Upload Image`, garment guide, color selector, fronts/backs, font actions, alignment actions, image source, filters, and final review copy).**
- [ ] **Step 2: Run the focused template tests and verify the failures correspond to the live English fallbacks.**
- [ ] **Step 3: Replace layout-only hardcoded display values with direct locale-aware copy and remove reliance on the early one-time global text walk as the primary mechanism; preserve every command, ID, binding, and flow branch.**
- [ ] **Step 4: Generate the ready-to-paste Admin merge file from the same verified Swedish catalog and document its merge boundary in comments.**
- [ ] **Step 5: Re-run focused template tests and verify they pass.**

### Task 5: Verification and controlled release

**Files:**
- Modify only files listed in Tasks 1–4.

**Interfaces:**
- Produces: tested `development` commit, Shopify extension/theme release when applicable, and an external PitchPrint handoff if Admin authentication remains unavailable.

- [ ] **Step 1: Run the focused PitchPrint tests, then one full `npm test`, lint, typecheck, and build.**
- [ ] **Step 2: Validate the Shopify extension without modifying production, inspect the final diff, and confirm no database or unrelated files changed.**
- [ ] **Step 3: Commit and push `development`; deploy only changed extension/theme assets after validation.**
- [ ] **Step 4: Reopen live public and Creator editors and verify desktop rendering. Check mobile/tablet viewports where browser support permits; do not submit products or orders.**
- [ ] **Step 5: If PitchPrint Admin remains unauthenticated, report the exact external files, Settings/Layout locations, backup/merge instructions, assignment preservation, and rollback steps instead of claiming the external layout is active.**

