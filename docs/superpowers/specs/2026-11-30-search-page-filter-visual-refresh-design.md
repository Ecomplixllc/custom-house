# Search Page Filter Visual Refresh

## Intent

Resolve bug-list item 4 by making the native Shopify search filters look and feel like the CustomHouse storefront while preserving Shopify's existing search, filtering, sorting, accessibility, and URL behavior.

## Goals

- Keep the current native horizontal filter toolbar on desktop.
- Keep Shopify's native filter drawer on mobile.
- Style filter summaries, popovers, checkboxes, swatches, price fields, sorting, grid controls, active-filter pills, clear actions, result counts, and empty states.
- Use the existing CustomHouse search palette: black `#08090a`, purple `#842bff`, lime `#baff00`, white text, and muted grey supporting text.
- Provide clear hover, selected, open, disabled, and keyboard-focus states.
- Scope every change to the search page so collection filters and unrelated theme controls are not affected.

## Non-goals

- Do not replace Shopify's native facet Liquid, JavaScript, or URL handling.
- Do not add new filter data or change Shopify Search & Discovery configuration.
- Do not redesign product cards, the search hero, or the global header in this change.
- Do not deploy directly to production before manual approval.

## Constraints

- Preserve the Horizon theme's native filter behavior and accessibility markup.
- Avoid broad selectors that could change filters outside the search template.
- Support desktop and mobile layouts without hiding controls.
- Respect reduced-motion preferences.

## Approaches Considered

1. Extend the existing scoped search stylesheet. This is the selected approach because it preserves native behavior and has the lowest launch risk.
2. Convert desktop filters to a permanent left sidebar. This changes the established layout and was not selected.
3. Rebuild filters with custom Liquid and JavaScript. This provides more control but duplicates Shopify behavior and creates unnecessary launch risk.

## Selected Design

The existing `customhouse-search.css` asset will receive search-scoped rules for the actual Horizon facet classes. Desktop will remain a compact horizontal toolbar. Filter popovers will use dark panels, purple borders and active states, lime selection and focus indicators, and branded active-filter pills. Mobile will retain the native drawer with matching styling, readable spacing, a visible close control, and full-width actions.

## Verification

- Add a failing regression test that checks the real native facet selectors and branded interaction states.
- Verify the focused search test fails before the stylesheet change and passes afterward.
- Run lint, typecheck, the full test suite, and build.
- Deploy only the `development` test version and stop for manual approval.

