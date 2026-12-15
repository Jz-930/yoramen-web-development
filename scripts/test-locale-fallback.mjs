import assert from "node:assert/strict";
import { test } from "node:test";
import { decidePageFallback } from "../src/i18n/fallback.ts";

const blocks = (critical = [], ordinary = []) => ({
  critical, ordinary, all: [...critical, ...ordinary],
});

test("a changed homepage headline keeps the localized route and language switcher", () => {
  assert.deepEqual(decidePageFallback(blocks(["homePage.hero"], ["promotion"])), {
    action: "in-place-english", blockIds: ["homePage.hero", "promotion"],
  });
});

test("several new dishes fall back independently without redirecting the menu", () => {
  assert.deepEqual(decidePageFallback(blocks([], ["ramen", "gyoza", "ramen"])), {
    action: "in-place-english", blockIds: ["gyoza", "ramen"],
  });
});

test("a healthy translation renders normally and unavailable data still redirects", () => {
  assert.equal(decidePageFallback(blocks()).action, "render-localized");
  assert.equal(decidePageFallback(blocks(), false).action, "redirect-to-english");
});
