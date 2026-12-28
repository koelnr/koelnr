// Run from apps/web: node --experimental-strip-types --test src/components/pages/email.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { composeBody, composeMailto, MAX_LINK } from "./email.ts";

const link = (value) => composeMailto("a@b.com", "A job", composeBody([{ label: "The job", value }], "Asha"));
const bodyOf = (href) => decodeURIComponent(href.split("&body=")[1]);

test("line breaks, &, ₹, Hindi and Punjabi survive the link", () => {
  const value = "Bills & orders: ₹500?\nहिन्दी\r\nਪੰਜਾਬੀ #2 = 100%";
  const { href } = link(value);
  assert.equal(bodyOf(href), "The job:\r\nBills & orders: ₹500?\r\nहिन्दी\r\nਪੰਜਾਬੀ #2 = 100%\r\n\r\nAsha");
  assert.ok(href.includes("%0D%0A") && href.includes("%26") && href.includes("%E2%82%B9"));
  assert.equal(href.split("&").length, 2, "only the separator between subject and body");
  assert.ok(!/[\s#₹]/.test(href));
});

test("empty answers are left out", () => {
  assert.equal(composeBody([{ label: "A", value: "  " }, { label: "B", value: "x" }], " "), "B:\r\nx");
});

test("length limit", () => {
  const spare = MAX_LINK - link("x").href.length;
  assert.equal(link("x".repeat(spare + 1)).tooLong, false);
  assert.equal(link("x".repeat(spare + 2)).tooLong, true);
  assert.equal(link("ह".repeat(250)).tooLong, true, "each Hindi letter costs 9 characters");
});

test("a broken surrogate does not throw", () => {
  assert.doesNotThrow(() => link("a\ud800"));
});
