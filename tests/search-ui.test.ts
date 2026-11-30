import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("search modal and results page share the scoped CustomHouse visual system", () => {
  const header = readFileSync("theme-live-cart/sections/search-header.liquid", "utf8");
  const modal = readFileSync("theme-live-cart/snippets/search-modal.liquid", "utf8");
  const styles = readFileSync("theme-live-cart/assets/customhouse-search.css", "utf8");

  assert.match(header, /customhouse-search\.css/);
  assert.match(modal, /customhouse-search\.css/);
  assert.match(styles, /\.search-page__header/);
  assert.match(styles, /\.search-modal__content/);
  assert.match(styles, /\.predictive-search-results__card/);
  assert.match(styles, /\.product-grid__item/);
  assert.match(styles, /#baff00/i);
  assert.match(styles, /#842bff/i);
  assert.match(styles, /@media screen and \(max-width: 749px\)/);
  assert.doesNotMatch(styles, /display:\s*none\s*!important/);
});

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
