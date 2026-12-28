// Run with: pnpm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { composeBody, composeMailto, MAX_LINK, MAX_LINK_WINDOWS } from "./email.ts";

const link = (value, limit = MAX_LINK_WINDOWS) =>
  composeMailto("a@b.com", "A job", composeBody([{ label: "The job", value }], "Asha"), limit);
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

for (const limit of [MAX_LINK_WINDOWS, MAX_LINK]) {
  test(`length limit of ${limit}`, () => {
    const spare = limit - link("x", limit).href.length;
    assert.equal(link("x".repeat(spare + 1), limit).tooLong, false);
    assert.equal(link("x".repeat(spare + 2), limit).tooLong, true);
  });
}

test("600 Hindi letters fit outside Windows only", () => {
  const value = "ह".repeat(600);
  assert.equal(link(value, MAX_LINK).tooLong, false);
  assert.equal(link(value, MAX_LINK_WINDOWS).tooLong, true);
});

test("a broken surrogate does not throw", () => {
  assert.doesNotThrow(() => link("a\ud800"));
});
